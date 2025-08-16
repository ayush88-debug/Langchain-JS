import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { RunnableLambda } from "@langchain/core/runnables";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.0-flash",
  temperature: 0
});


const promptTemplate = ChatPromptTemplate.fromMessages([
    ['system', 'Translate the following from English into {language}. only translate the text and give output of only translated text'],
    ['human', '{text}']
])

// consoling actual template made
// console.log(await promptTemplate.invoke({language:"spanish",text:'Hi, How are you. Nice to meet you'}))

const chain = promptTemplate.pipe(model)

// console.log(await chain.invoke({language:"spanish",text:'Hi, How are you. Nice to meet you'}))
// await chain.invoke({language:"spanish",text:'Hi, How are you. Nice to meet you, My name is ayush'}).then((res) => console.log(res.content))

const analystPrompt = ChatPromptTemplate.fromTemplate("Is this translation will be good for formal meeting {translation}")

const composedChain= new RunnableLambda({
    func: async (input)=>{
        const result = await chain.invoke(input)
        return {translation: result.content}
    }
}).pipe(analystPrompt).pipe(model)

console.log(await composedChain.invoke({language:"spanish",text:'Hi, How are you. Nice to meet you, My name is ayush'}))