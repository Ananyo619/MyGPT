const { Configuration, OpenAIApi } = require('openai');
const configuration = new Configuration({ apiKey:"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"});
const openai = new OpenAIApi(configuration);

export async function sendMsgToOpenAI(message) {
    const res = await openai.createChatCompletion({
        model: 'text-davinci-003',
        prompt: message,
        temperature: 0.7,
        max_tokens: 256,
        top_p: 1,
        frequency_penalty: 0,
        presence_penalty: 0,
    });
    return res.data.choices[0].text;
}