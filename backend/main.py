from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from fastapi import UploadFile, File, Form
from pathlib import Path
import shutil
import json

from services.pdf_service import extract_text
from services.chunk_service import chunk_text
from services.embedding_service import create_embeddings
from services.chroma_service import store_chunks, search_chunks
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Notesyy API")
UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Welcome to Notesyy Backend 🚀"
    }

@app.get("/health")
def health():
    return {
        "status": "Backend is running"
    }

# ----------------------------
# Pydantic Models 
# ----------------------------

class Subject(BaseModel):
    name: str

class QuestionRequest(BaseModel):
    subject: str
    question: str

class StudyGuideRequest(BaseModel):
    subject: str
    unit: str
    study_mode: str

class QuizRequest(BaseModel):
    subject: str
    unit: str

class FlashcardsRequest(BaseModel):
    subject: str
    unit: str

subjects = []

STUDY_MODE_INSTRUCTIONS = {
    "detailed": "Give a comprehensive explanation of every concept in this unit.",
    "easy": "Explain this unit in simple language, using analogies and real-life examples.",
    "visual": "Explain this unit using diagrams, flowcharts, tables and comparisons wherever possible, described in markdown.",
    "numerical": "Focus on solved numerical problems and step-by-step calculations for this unit.",
    "quick": "Give a five-minute quick revision covering only the most important topics.",
    "complete": "Generate the ultimate, complete revision guide containing everything required before exams.",
}

# ----------------------------
# Subject APIs
# ----------------------------

@app.get("/subjects")
def get_subjects():
    return subjects

@app.post("/subjects")
def create_subject(subject: Subject):
    new_subject = {
        "id": len(subjects) + 1,
        "name": subject.name
    }
    subjects.append(new_subject)
    return {
        "subject": new_subject
    }

# ----------------------------
# Upload API
# ----------------------------
@app.post("/upload")
async def upload_file(
    subject: str = Form(...),
    unit: str = Form(...),
    file: UploadFile = File(...)
):
    subject_folder = UPLOAD_DIR / subject
    unit_folder = subject_folder / unit

    unit_folder.mkdir(parents=True, exist_ok=True)
    file_path = unit_folder / file.filename

    with file_path.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    text = extract_text(file_path)
    chunks = chunk_text(text)
    embeddings = create_embeddings(chunks)

    print("========== STORING ==========")
    print("Subject:", subject)
    print("Unit:", unit)
    print("=============================")

    store_chunks(
        subject,
        unit,
        chunks,
        embeddings
    )

    return {
        "message": "Stored successfully",
        "chunks": len(chunks),
        "embeddings": len(embeddings)
    }

# ----------------------------
# Ask Notes API
# ----------------------------
@app.post("/ask")
def ask_notes(request: QuestionRequest):
    question_embedding = create_embeddings(
        [request.question]
    )[0]

    results = search_chunks(
        question_embedding,
        request.subject
    )

    context = "\n\n".join(results["documents"][0]) if results.get("documents") else ""

    # Local import avoids circular dependency issues
    from services.gemini_service import ask_gemini 
    answer = ask_gemini(context, request.question)

    return {
        "answer": answer
    }

# ----------------------------
# Study Guide Generation API
# ----------------------------
@app.post("/generate-study-guide")
def generate_study_guide(request: StudyGuideRequest):
    instruction = STUDY_MODE_INSTRUCTIONS.get(
        request.study_mode, STUDY_MODE_INSTRUCTIONS["detailed"]
    )

    # Use the instruction + subject/unit as the retrieval query
    query_text = f"{instruction} Subject: {request.subject}, Unit: {request.unit}"
    query_embedding = create_embeddings([query_text])[0]

    print("========== SEARCHING ==========")
    print("Subject:", request.subject)
    print("Unit:", request.unit)
    print("===============================")

    results = search_chunks(query_embedding, request.subject)
    print("===== CHROMA RESULTS =====")
    print(results)
    print("==========================")
    context = "\n\n".join(results["documents"][0]) if results.get("documents") else ""

    print("Gemini instructions sent structure check context output length:", len(context))
    prompt = (
        f"{instruction}\n\n"
        f"Subject: {request.subject}\n"
        f"Unit: {request.unit}\n\n"
        "Format the response in clean markdown with headings, lists, and tables where useful."
    )

    # Local import avoids circular dependency issues
    from services.gemini_service import ask_gemini 
    content = ask_gemini(context, prompt)

    return {
        "content": content
    }

# ----------------------------
# Quiz Generation API
# ----------------------------
@app.post("/generate-quiz")
def generate_quiz(request: QuizRequest):
    query_text = f"Key concepts and facts for a quiz. Subject: {request.subject}, Unit: {request.unit}"
    query_embedding = create_embeddings([query_text])[0]
    results = search_chunks(query_embedding, request.subject)
    context = "\n\n".join(results["documents"][0]) if results.get("documents") else ""
    prompt = (
        "Create a 5-question multiple choice quiz based on the notes below.\n"
        "Respond with ONLY valid JSON, no markdown, no explanation, in this exact shape:\n"
        '{"questions": [{"question": "...", "options": ["...", "...", "...", "..."], "answer": "..."}]}\n'
        "The 'answer' field must exactly match one of the strings in 'options'.\n\n"
        f"Subject: {request.subject}\nUnit: {request.unit}"
    )
    
    from services.gemini_service import ask_gemini
    raw = ask_gemini(context, prompt)
    try:
        cleaned = raw.strip().strip("`")
        if cleaned.lower().startswith("json"):
            cleaned = cleaned[4:].strip()
        data = json.loads(cleaned)
    except Exception:
        data = {"questions": []}
    return data

# ----------------------------
# Flashcards Generation API
# ----------------------------
@app.post("/generate-flashcards")
def generate_flashcards(request: FlashcardsRequest):
    query_text = f"Key terms and definitions for flashcards. Subject: {request.subject}, Unit: {request.unit}"
    query_embedding = create_embeddings([query_text])[0]
    results = search_chunks(query_embedding, request.subject)
    context = "\n\n".join(results["documents"][0]) if results.get("documents") else ""
    prompt = (
        "Create 8 flashcards based on the notes below.\n"
        "Respond with ONLY valid JSON, no markdown, no explanation, in this exact shape:\n"
        '{"flashcards": [{"front": "...", "back": "..."}]}\n\n'
        f"Subject: {request.subject}\nUnit: {request.unit}"
    )
    
    from services.gemini_service import ask_gemini
    raw = ask_gemini(context, prompt)
    try:
        cleaned = raw.strip().strip("`")
        if cleaned.lower().startswith("json"):
            cleaned = cleaned[4:].strip()
        data = json.loads(cleaned)
    except Exception:
        data = {"flashcards": []}
    return data