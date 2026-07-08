import { PDFParse } from 'pdf-parse';
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import fs from 'fs';
import { MistralAIEmbeddings } from "@langchain/mistralai";
import { Pinecone } from '@pinecone-database/pinecone'
import dotenv from "dotenv";
import { text } from 'stream/consumers';
import { log } from 'console';

dotenv.config();

const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
const index = pc.Index("rag-implementation")

// const databuffer = fs.readFileSync("./resume-mern.pdf");

// const parse = new PDFParse({
//     data: databuffer
// });

// const data = await parse.getText();

const embeddings = new MistralAIEmbeddings({
    apiKey: process.env.MISTRAL_API_KEY,
    model: "mistral-embed"
})

// const spliter = new RecursiveCharacterTextSplitter({
//     chunkSize: 400,
//     chunkOverlap: 0
// });

// const chunks = await spliter.splitText(data.text);

// console.log(chunk, chunk.length);

// const docs = await embeddings.embedDocuments(chunk)

// const docs = await Promise.all(chunks.map(async (chunk) => {
//     const embedding = await embeddings.embedQuery(chunk)
//     return {
//         text: chunk,
//         embedding
//     }
// }));

// const result = await index.upsert({
//     records: docs.map((doc, i) => ({
//         id: `doc-${i}`,
//         values: doc.embedding,
//         metadata: {
//             text: doc.text
//         }
//     }))
// });


// console.log(result)


// we have extracted the text form document, then converted into embeddings and stored in pinecone(a vector db). Now we are fetching the corresponding information from vector db

const queryEmbeddings = await embeddings.embedQuery("education qualification of the aspirant?");

const result = await index.query({
    vector: queryEmbeddings,
    topK: 2,
    includeMetadata: true
})

console.log(JSON.stringify(result));