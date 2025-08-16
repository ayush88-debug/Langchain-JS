import { ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { ChatPromptTemplate } from "@langchain/core/prompts";

import { createStuffDocumentsChain } from "langchain/chains/combine_documents";
import { createRetrievalChain } from 'langchain/chains/retrieval'

import { CheerioWebBaseLoader } from "@langchain/community/document_loaders/web/cheerio";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { MemoryVectorStore } from "langchain/vectorstores/memory";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.0-flash",
  temperature: 0
});

const querypromptTemplate = ChatPromptTemplate.fromTemplate("Answer the user query based on context.\n\nQuery: {input}\n\nContext:\n{context}")

const documentChain= await createStuffDocumentsChain({
    llm:model,
    prompt:querypromptTemplate,
    
})

// web laoder
const loader = new CheerioWebBaseLoader(
    'https://js.langchain.com/docs/integrations/document_loaders/web_loaders/'
)
const docs = await loader.load()

// Text Splitter
const splitter = new RecursiveCharacterTextSplitter({
    chunkSize:200,
    chunkOverlap:20
})
const splitDocs= await splitter.splitDocuments(docs)
// console.log(splitDocs)

// Embedding
const Embedding = new GoogleGenerativeAIEmbeddings({
    modelName: "embedding-001", // 768 dimensions
})

// vector store
const vectorStore = await MemoryVectorStore.fromDocuments(
    splitDocs,
    Embedding
)

// Retrieval
const retriever = vectorStore.asRetriever({})

// Retrieval chain
const retrievalChain = await createRetrievalChain({
    combineDocsChain : documentChain,
    retriever
})

const response = await retrievalChain.invoke({
    input:"List down all web web loaders",
})

console.log(response)

console.log("Actual Answer:\n")
console.log(response.answer)