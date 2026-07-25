import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function main() {
    const response = await client.responses.create({
        model: "gpt-5",
        input: "Hello! Please introduce yourself in one sentence.",
    });

    console.log(response.output_text);
}

main();