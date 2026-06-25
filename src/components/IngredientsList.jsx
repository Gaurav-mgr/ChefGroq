import "../index.css"
import { useState } from "react"

export default function IngredientsList(props) {
    const ingredientsListItems = props.ingredients.map(ingredient => (
        <li key={ingredient}>{ingredient}</li>
    ))

    function resetIngredients() {
        props.setIngredients([]);
        props.setRecipe("")
    }

    return (
        <section className="recipeGenerator">
            <h2>Ingredients on hand:</h2>
            <ul className="ingredients-list" aria-live="polite">{ingredientsListItems}</ul>
            <button className="resetIngred" onClick={resetIngredients}>Reset Ingredients</button>
            {props.ingredients.length > 3 && <div ref={props.ref} className="get-recipe-container">
                <div>
                    <h3>Ready for a recipe?</h3>
                    <p>Generate a recipe from your list of ingredients.</p>
                </div>
                <button onClick={props.getRecipe}>Get a recipe</button>
            </div>}
        </section>
    )
}