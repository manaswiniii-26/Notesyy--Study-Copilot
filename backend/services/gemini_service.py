import google.generativeai as genai
import os

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")


def ask_gemini(context, question):
    prompt = f"""
You are Notesyy.

Answer ONLY using the context below.

If the answer is not present, say:

"I couldn't find this in your uploaded notes."

Context:

{context}

Question:

{question}
"""

    response = model.generate_content(prompt)

    return response.text

