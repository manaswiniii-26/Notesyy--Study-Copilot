const BASE_URL = "http://127.0.0.1:8000";

/**
 * Requests a generated study guide from the backend.
 * @param {{ subject: string, unit: string, studyMode: string }} params
 * @returns {Promise<{ content: string }>}
 */
export async function generateStudyGuide({ subject, unit, studyMode }) {
  const response = await fetch(`${BASE_URL}/generate-study-guide`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ subject, unit, study_mode: studyMode }),
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

/**
 * Uploads a file into a subject/unit folder for indexing.
 * @param {{ subject: string, unit: string, file: File }} params
 * @returns {Promise<{ message: string, chunks: number, embeddings: number }>}
 */
export async function uploadFile({ subject, unit, file }) {
  console.log("[api] uploadFile called with:", { subject, unit, fileName: file?.name });

  const formData = new FormData();
  formData.append("subject", subject);
  formData.append("unit", unit);
  formData.append("file", file);

  console.log("[api] sending POST to", `${BASE_URL}/upload`);

  const response = await fetch(`${BASE_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  console.log("[api] response status:", response.status);

  if (!response.ok) {
    throw new Error(`Upload failed with status ${response.status}`);
  }

  const data = await response.json();
  console.log("[api] upload success:", data);
  return data;
}

/**
 * Requests a generated quiz from the backend.
 * @param {{ subject: string, unit: string }} params
 * @returns {Promise<{ questions: Array<{ question: string, options: string[], answer: string }> }>}
 */
export async function generateQuiz({ subject, unit }) {
  const response = await fetch(`${BASE_URL}/generate-quiz`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ subject, unit }),
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

/**
 * Requests generated flashcards from the backend.
 * @param {{ subject: string, unit: string }} params
 * @returns {Promise<{ flashcards: Array<{ front: string, back: string }> }>}
 */
export async function generateFlashcards({ subject, unit }) {
  const response = await fetch(`${BASE_URL}/generate-flashcards`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ subject, unit }),
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}
