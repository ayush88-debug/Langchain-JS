import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import {Document} from '@langchain/core/documents'
import { createStuffDocumentsChain } from "langchain/chains/combine_documents";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.0-flash",
  temperature: 0
});

const querypromptTemplate = ChatPromptTemplate.fromTemplate("Answer the user query based on context \n query:{query} \n context:{context}")

const documentChain= await createStuffDocumentsChain({
    llm:model,
    prompt:querypromptTemplate
})

const DocumentA = new Document({
    pageContent:"LangChain Expression Language Cheatsheet This is a quick reference for all the most important LCEL primitives. For more advanced usage see the LCEL how-to guides and the full API reference.", 
})
const DocumentB = new Document({
    pageContent:"User name is Ayush Ghavghave", 
})

const response = await documentChain.invoke({
    query:["what is LCEL"],
    context:[DocumentA, DocumentB]
})

console.log(response)