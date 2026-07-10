import chromadb

client = chromadb.PersistentClient(path="chroma_db")

collection = client.get_or_create_collection(
    name="notesyy"
)
def store_chunks(subject, unit, chunks, embeddings):
    ids = []

    metadatas = []

    for i, chunk in enumerate(chunks):
        ids.append(f"{subject}_{unit}_{i}")

        metadatas.append({
            "subject": subject,
            "unit": unit
        })

    collection.add(
        ids=ids,
        documents=chunks,
        embeddings=embeddings,
        metadatas=metadatas
    )

def search_chunks(question_embedding, subject, n_results=5):

    results = collection.query(
        query_embeddings=[question_embedding],
        where={"subject": subject},
        n_results=n_results
    )

    return results