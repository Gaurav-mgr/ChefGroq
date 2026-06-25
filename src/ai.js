import Groq from "groq-sdk";

const groq = new Groq({
    apiKey: import.meta.env.VITE_MY_API_KEY,
    dangerouslyAllowBrowser: true,
});

export async function getRecipeFromMistral(ingredientsArr) {
    const ingredientsString = ingredientsArr.join(", ");

    try {
        const response = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                {
                    role: "system",
                    content: "You are a professional chef. Given a list of ingredients, suggest a recipe. Format your response entirely in markdown."
                },
                {
                    role: "user",
                    content: `I have these ingredients: ${ingredientsString}. Please suggest a recipe in either English or Nepali language as in the language I provided the ingredients in! p.s. Please don't get confused in Nepali language and Hindi language, as I want in Nepali language when I ask in Nepali language.`
                }
            ],
            max_tokens: 1024,
        });

        return response.choices[0]?.message?.content || "No recipe found.";
    } catch (error) {
        console.error("Groq API Error:", error.message);
        return "Sorry, Chef Claude ran into an error generating your recipe.";
    }
}