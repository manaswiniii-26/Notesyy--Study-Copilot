# Notesyy

Notesyy is an AI-powered study companion that transforms scattered academic resources into structured, personalized study material.

Instead of functioning as a chatbot, Notesyy is designed around the way students actually revise. Upload your semester notes, organize them subject-wise, select a unit, choose a study mode, and let AI generate complete revision material tailored to your learning style.

Demo Video
https://youtu.be/h-Yg4Dkb1sI
---

## Features

### Library

- Create unlimited subject folders
- Organize notes unit-wise
- Upload PDFs and study material
- Rename and delete subjects, folders, and files
- Persistent storage for subjects and uploaded content

---

### AI Revision

Generate complete study material for any selected unit using multiple study modes:

- Detailed Explanation
- Easy Explanation
- Visual Explanation
- Numerical Explanation
- Quick Overview
- Complete Study Guide

Each study mode uses your uploaded notes to generate structured learning content instead of simple question-answer responses.

---

### Quiz Generation

Generate quizzes directly from your uploaded notes to test understanding.

---

### Flashcards

Create AI-generated flashcards for quick revision.

---

### AI-Powered Retrieval

Notesyy uses Retrieval-Augmented Generation (RAG) to ensure responses are grounded in your uploaded study material.

Pipeline:

PDF Upload
→ Text Extraction
→ Intelligent Chunking
→ Sentence Embeddings
→ ChromaDB Vector Storage
→ Retrieval
→ Gemini Response Generation

---

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- Framer Motion
- React Router
- Lucide React

### Backend

- FastAPI
- Python

### AI

- Google Gemini
- Sentence Transformers
- ChromaDB
- Retrieval-Augmented Generation (RAG)

---

## Project Structure

```
Notesyy
│
├── frontend
│   ├── components
│   ├── pages
│   ├── api
│   └── assets
│
├── backend
│   ├── services
│   ├── uploads
│   ├── chroma_db
│   └── main.py
│
└── docs
```

---

## How It Works

### 1. Upload Notes

Upload PDFs and organize them by subject and unit.

---

### 2. AI Processing

The backend:

- extracts text
- splits content into chunks
- creates embeddings
- stores vectors inside ChromaDB

---

### 3. Study

Select:

Subject

↓

Unit

↓

Study Mode

↓

Generate AI-powered study material

---

### 4. Revise

Use generated notes to:

- Study concepts
- Attempt quizzes
- Review flashcards

---

## Running Locally

### Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/Notesyy.git
cd Notesyy
```

---

### Frontend

```bash
cd notesyy-dashboard

npm install

npm run dev
```

---

### Backend

```bash
cd backend

pip install -r requirements.txt

uvicorn main:app --reload
```

---

### Environment Variables

Create a `.env` file inside `backend`.

```env
GEMINI_API_KEY=YOUR_API_KEY
```

---

## Future Roadmap

- Exam countdown dashboard
- Weak topic analysis
- PYQ analysis
- Formula sheets
- AI-powered visual diagrams
- Semester progress tracking
- Cloud database
- Authentication
- Multi-device synchronization

---

## Motivation

Most AI study tools are built around conversations.

Notesyy was designed around revision.

The goal is to help students learn an entire unit in the way they prefer, rather than asking multiple individual questions.

---

## License

This project is licensed under the MIT License.
