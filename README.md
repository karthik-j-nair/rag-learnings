# RAG (Retrieval-Augmented Generation)

## What is RAG?

**RAG (Retrieval-Augmented Generation)** is a technique where an AI model first **retrieves relevant information** from an external source (PDFs, documents, databases, websites, etc.) and then **uses that information to generate an answer**.

> **Simple Definition:**
>
> RAG = **Retrieve → Generate**

---

# Why do we need RAG?

Large Language Models (LLMs) have some limitations:

- Their knowledge can become outdated.
- They don't know your private documents.
- They can hallucinate (generate incorrect information).
- They cannot remember every company or personal document.

RAG solves these problems by retrieving the required information before answering.

---

# Example Without RAG

### User

```
Who is the Prime Minister of India?
```

The LLM already knows this.

```
User
   │
   ▼
LLM
   │
   ▼
Answer
```

No RAG is required because this is general knowledge.

---

# Example With RAG

Suppose you upload a PDF containing your company's leave policy.

### User

```
How many casual leaves do employees get?
```

The LLM doesn't know your company's private policy.

Instead:

```
User
   │
   ▼
Search PDF
   │
   ▼
Retrieve relevant section
   │
   ▼
LLM
   │
   ▼
Answer
```

This is RAG.

---

# Complete RAG Workflow

```
                PDF / Documents
                       │
                       ▼
              1. Document Loader
                       │
                       ▼
               2. Text Splitter
                       │
                       ▼
              3. Embedding Model
                       │
                       ▼
              4. Vector Database
──────────────────────────────────────────────
               User asks Question
                       │
                       ▼
               5. Query Embedding
                       │
                       ▼
               6. Similarity Search
                       │
                       ▼
             7. Retrieve Top Chunks
                       │
                       ▼
        8. Send Context + Question to LLM
                       │
                       ▼
                 Final Answer
```

---

# Step 1 - Document Loading

Load your document.

Example:

- PDF
- DOCX
- TXT
- Website
- Database

Example (JavaScript)

```javascript
const loader = new PDFLoader("./notes.pdf");
const docs = await loader.load();
```

---

# Step 2 - Text Splitting

Large documents are divided into small chunks.

Instead of

```
100 Pages
```

it becomes

```
Chunk 1

Chunk 2

Chunk 3

Chunk 4
```

### Why?

Because embedding models and LLMs work much better with smaller pieces of text.

---

# Step 3 - Embedding

Each chunk is converted into numbers (vectors).

Example:

```
React is a JavaScript library.
```

becomes

```
[-0.52, 0.81, 1.22, ..., -0.09]
```

These numbers are called **Embeddings**.

They represent the **meaning** of the sentence.

---

# What is an Embedding?

An embedding is simply a numerical representation of text.

Example

```
"React is a JavaScript library"

↓

[-0.52, 0.81, ..., 0.31]
```

Every sentence gets converted into a vector.

---

# Important Point

The embedding model **does NOT memorize the sentence.**

It simply converts the text into coordinates.

Think of it as converting text into a location in a huge mathematical space.

---

# Step 4 - Store in Vector Database

Store

- Original Chunk
- Embedding Vector

Example

```
Chunk:

React is a JavaScript library.

↓

Embedding

[-0.52, 0.81, ...]
```

Stored inside

- Chroma
- Pinecone
- FAISS
- Qdrant
- Weaviate

---

# User asks a question

Example

```
What is React?
```

---

# Step 5 - Query Embedding

The user's question is embedded using **the SAME embedding model**.

```
What is React?

↓

[-0.50, 0.79, ...]
```

Notice something...

The document and the question are converted using the **same model**.

---

# How does it find the correct answer?

This is the most common interview question.

Suppose our PDF contains

```
React is a JavaScript library for building user interfaces.
```

The embedding becomes

```
Vector A
```

User asks

```
Explain React.
```

The question becomes

```
Vector B
```

Since both have almost the same meaning,

```
Vector A ≈ Vector B
```

they become very close inside vector space.

---

# Does the model already know my private information?

Suppose your PDF contains

```
My name is Karthik.
Employee ID : EMP123
```

The embedding model has NEVER seen this information during training.

Then how does it create embeddings?

### Answer

The embedding model does **NOT need to know the information.**

It simply applies the mathematical function it learned during training.

Think of it like this

```
Training
      │
Learns HOW to convert text into vectors

↓

Inference

Your PDF

↓

Vectors
```

No retraining happens.

---

# What if my data is private?

Suppose

```
Employee ID : EMP123
```

is stored.

Later user asks

```
What is my employee ID?
```

The question is embedded.

The stored chunk is embedded.

Both vectors become close because they talk about **Employee ID**.

The vector database retrieves

```
Employee ID : EMP123
```

The LLM simply reads the retrieved text and answers.

The LLM never memorized EMP123.

It only read it from the retrieved document.

---

# Does embedding work only for known words?

No.

Suppose you create a completely new word.

```
Project Zyxtron
```

The model has probably never seen this word.

It can still create embeddings.

Why?

Because modern embedding models use **subword tokenization**.

Example

```
Zyxtron

↓

Zyx

tron
```

So the model can still generate an embedding.

---

# Step 6 - Similarity Search

The vector database compares

Question Vector

with

Stored Vectors

using

- Cosine Similarity ⭐
- Euclidean Distance
- Dot Product

Usually, Cosine Similarity is used.

The closest vectors are retrieved.

---

# Step 7 - Retrieve Relevant Chunks

Example

Retrieved Chunk

```
React is a JavaScript library for building user interfaces.
```

Only relevant chunks are sent to the LLM.

Not the whole PDF.

---

# Step 8 - LLM Generates Answer

Now the LLM receives

```
Context

React is a JavaScript library...

Question

What is React?
```

The LLM generates

```
React is a JavaScript library used for building user interfaces.
```

---

# Difference Between Embedding Model and LLM

## Embedding Model

Job

```
Text

↓

Vectors
```

Examples

- OpenAI Embeddings
- Gemini Embeddings
- BGE
- Sentence Transformers

---

## LLM

Job

```
Context

+

Question

↓

Answer
```

Examples

- GPT
- Gemini
- Claude
- Llama

---

# Real-Life Analogy

Imagine a Library.

Without RAG

```
Question

↓

Answer from Memory
```

With RAG

```
Question

↓

Search Library

↓

Find Correct Book

↓

Read Relevant Page

↓

Answer
```

Exactly how RAG works.

---

# Chat History Example

Suppose user says

```
My name is Karthik.
```

100 messages later

```
What is my name?
```

Instead of sending all 100 messages,

RAG retrieves only

```
My name is Karthik.
```

Then sends

```
Context

My name is Karthik.

Question

What is my name?
```

The LLM answers

```
Your name is Karthik.
```

This is called **Conversation RAG**.

---

# Interview Definition

> RAG (Retrieval-Augmented Generation) is an architecture in which documents are first converted into embeddings and stored in a vector database. When a user asks a question, the same embedding model converts the question into a vector, the vector database retrieves the most semantically similar document chunks using similarity search, and those chunks are provided to the LLM to generate an accurate, context-aware answer.

---

# Key Points to Remember

✅ RAG = Retrieve + Generate

✅ LLM does not memorize private documents.

✅ Documents are split into chunks.

✅ Every chunk is converted into embeddings.

✅ Embeddings represent semantic meaning.

✅ Vector databases store embeddings.

✅ User questions are embedded using the same model.

✅ Similar vectors are retrieved using cosine similarity.

✅ Retrieved context is sent to the LLM.

✅ LLM generates the final answer.

---

# One-Line Summary

```
Documents
    ↓
Split into Chunks
    ↓
Embeddings
    ↓
Vector Database
──────────────────────────────
User Question
    ↓
Embedding
    ↓
Similarity Search
    ↓
Relevant Chunks
    ↓
LLM
    ↓
Final Answer
```