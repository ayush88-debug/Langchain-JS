import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser, CommaSeparatedListOutputParser } from "@langchain/core/output_parsers";
import { StructuredOutputParser } from "langchain/output_parsers";
import z from 'zod'

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.0-flash",
  temperature: 0
});

async function callStringOutputParser() {
    const prompt = ChatPromptTemplate.fromTemplate("Tell a joke about {word}.")
    const Stringparser = new StringOutputParser()

    const chain = prompt.pipe(model).pipe(Stringparser)

    return await chain.invoke({word: "cat"})
}


async function callListOutputParser(params) {
    const prompt = ChatPromptTemplate.fromMessages([
        [
        "system","Provide 5 opposite words, seperated by commas, for a word that the user will provide.",
        ],
        ["human", "{word}"]
    ]);
    const listParser = new CommaSeparatedListOutputParser();

    console.log(listParser.invoke)

    const chain = prompt.pipe(model).pipe(listParser)

    return await chain.invoke({word:"good"})

}

async function callStructuredParser() {
    const prompt = ChatPromptTemplate.fromMessages([
        ['system','provide structured learning plan based on information given by user.\n {format_instruction}\n\nIMPORTANT: Return only valid JSON without markdown code blocks or backticks.'],
        ['human','{information}']
    ])

    const outputParser = StructuredOutputParser.fromZodSchema(
        z.object({
            planName: z.string().describe("name or title of learning plan"),
            modules: z.array(z.object({
                moduleName:z.string().describe("Title of the module"),
                Description:z.string().describe("Description of module which contain what will be taught in the module")

            })).describe("list or array of modules. each module is object which contain two fields 'moduleName' and  'Description'")
        }).describe("Personalized learning plan based on user requrnment and their knowledge level")
    )

    const chain = prompt.pipe(model).pipe(outputParser)

    return await chain.invoke({
        information:"I want to learn hooks in react",
        format_instruction: outputParser.getFormatInstructions()
    })  
}



// Outputs:

// const response = await callStringOutputParser()
// const response = await callListOutputParser()
const response = await callStructuredParser()
console.log(response)