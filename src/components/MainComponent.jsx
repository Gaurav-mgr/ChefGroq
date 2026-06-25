import React from "react"
import IngredientsList from "./IngredientsList"
import ClaudeRecipe from "./GroqRecipe"
import { getRecipeFromMistral } from "../ai"
import "../index.css"
import Loading from './Preloader/Loading'
import Pan from "../assets/ChefGroq/items.png"

export default function Main() {

    //preloader


    const [ingredients, setIngredients] = React.useState([])
    const [recipe, setRecipe] = React.useState("")
    console.log(recipe)
    const recipeSection = React.useRef(null)

    React.useEffect(() => {
        if (recipe != "" && recipeSection.current != null) {
            recipeSection.current.scrollIntoView({ behavior: "smooth" })
        }
    }, [recipe])


    async function getRecipe() {
        const recipeMarkdown = await getRecipeFromMistral(ingredients)
        setRecipe(recipeMarkdown)
    }

    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient")
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    }

    return (
        <>
            <Loading />
            <main>


                <form action={addIngredient} className="add-ingredient-form">
                    <input
                        type="text"
                        placeholder="e.g. oregano"
                        aria-label="Add ingredient"
                        name="ingredient"
                    />
                    <button>Add ingredient</button>
                </form>

                {ingredients.length > 0 ?
                    <IngredientsList
                        ref={recipeSection}
                        ingredients={ingredients}
                        getRecipe={getRecipe}
                        setIngredients={setIngredients}
                        setRecipe={setRecipe}
                    />
                    :
                    <section className="IngredientList">
                        <h3 className="instruction">
                            Note: Add at least 4 ingredients to get a recipe from Chef Groq.
                        </h3>
                        <img src={Pan} alt="pan" />
                    </section>
                }

                {recipe && <ClaudeRecipe recipe={recipe} />}
            </main>
        </>
    )
}