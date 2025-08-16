import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";

const messages = [
    new SystemMessage("Translate the following from English into spanish"),
    new HumanMessage("Hii, My name is Ayush")
]

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.0-flash",
  temperature: 0
});

// const response = await model.batch(["Tell me what is genai","tell me a joke"])
const response = await model.stream(messages)

// console.log(response)
for await (const chunk of response){
    console.log(chunk.content)
}
