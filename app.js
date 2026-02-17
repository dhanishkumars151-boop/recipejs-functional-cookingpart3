const RecipeApp = (() => {
    console.log("RecipeApp initializing...");

    // =============================
    // DATA
    // =============================
    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            time: 25,
            difficulty: "easy",
            description: "Creamy Italian pasta.",
            ingredients: ["Spaghetti", "Eggs", "Cheese", "Pepper", "Bacon"],
            steps: [
                "Boil pasta",
                {
                    text: "Prepare sauce",
                    substeps: [
                        "Beat eggs",
                        "Add cheese",
                        "Mix pepper"
                    ]
                },
                "Combine pasta and sauce",
                "Serve hot"
            ]
        },
        {
            id: 2,
            title: "Chicken Tikka Masala",
            time: 45,
            difficulty: "medium",
            description: "Spiced tomato curry.",
            ingredients: ["Chicken", "Tomato", "Onion", "Spices", "Cream"],
            steps: [
                "Cook chicken",
                {
                    text: "Make gravy",
                    substeps: [
                        "Fry onions",
                        "Add tomato",
                        {
                            text: "Add spices",
                            substeps: ["Cumin", "Chili", "Garam masala"]
                        }
                    ]
                },
                "Combine and simmer",
                "Serve with rice"
            ]
        },
        {
            id: 3,
            title: "Greek Salad",
            time: 15,
            difficulty: "easy",
            description: "Fresh vegetable salad.",
            ingredients: ["Tomato", "Cucumber", "Olives", "Feta", "Olive oil"],
            steps: ["Chop vegetables", "Mix ingredients", "Add dressing", "Serve"]
        }
    ];

    const recipeContainer = document.querySelector("#recipe-container");
    const filterButtons = document.querySelectorAll("[data-filter]");
    const sortButtons = document.querySelectorAll("[data-sort]");

    let currentFilter = "all";
    let currentSort = "none";

    // =============================
    // RECURSION FUNCTION
    // =============================
    const renderSteps = (steps, level = 0) => {
        let html = "<ul>";

        steps.forEach(step => {
            if (typeof step === "string") {
                html += `<li class="step level-${level}">${step}</li>`;
            } else {
                html += `<li class="step level-${level}">
                            ${step.text}
                            ${renderSteps(step.substeps, level + 1)}
                         </li>`;
            }
        });

        html += "</ul>";
        return html;
    };

    const createRecipeCard = (recipe) => {
        return `
            <div class="recipe-card">
                <h3>${recipe.title}</h3>
                <div class="recipe-meta">
                    <span>⏱️ ${recipe.time} min</span>
                    <span class="difficulty ${recipe.difficulty}">
                        ${recipe.difficulty}
                    </span>
                </div>
                <p>${recipe.description}</p>

                <button class="toggle-btn"
                        data-recipe-id="${recipe.id}"
                        data-toggle="steps">
                        Show Steps
                </button>

                <button class="toggle-btn"
                        data-recipe-id="${recipe.id}"
                        data-toggle="ingredients">
                        Show Ingredients
                </button>

                <div class="steps-container"
                     data-recipe-id="${recipe.id}">
                     ${renderSteps(recipe.steps)}
                </div>

                <div class="ingredients-container"
                     data-recipe-id="${recipe.id}">
                     <ul>
                        ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
                     </ul>
                </div>
            </div>
        `;
    };

    const renderRecipes = (data) => {
        recipeContainer.innerHTML = data.map(createRecipeCard).join("");
    };

    const applyFilter = (data, filter) => {
        if (filter === "easy" || filter === "medium" || filter === "hard") {
            return data.filter(r => r.difficulty === filter);
        }
        if (filter === "quick") {
            return data.filter(r => r.time < 30);
        }
        return data;
    };

    const applySort = (data, sort) => {
        const copy = [...data];

        if (sort === "name") {
            return copy.sort((a, b) => a.title.localeCompare(b.title));
        }
        if (sort === "time") {
            return copy.sort((a, b) => a.time - b.time);
        }
        return copy;
    };

    const updateDisplay = () => {
        let result = applyFilter(recipes, currentFilter);
        result = applySort(result, currentSort);
        renderRecipes(result);
    };

    const handleToggleClick = (e) => {
        const button = e.target.closest(".toggle-btn");
        if (!button) return;

        const id = button.dataset.recipeId;
        const type = button.dataset.toggle;

        const container = document.querySelector(
            `.${type}-container[data-recipe-id="${id}"]`
        );

        container.classList.toggle("visible");

        button.textContent = container.classList.contains("visible")
            ? `Hide ${type}`
            : `Show ${type}`;
    };

    const setupEventListeners = () => {
        recipeContainer.addEventListener("click", handleToggleClick);

        filterButtons.forEach(btn => {
            btn.addEventListener("click", (e) => {
                currentFilter = e.target.dataset.filter;
                updateDisplay();
            });
        });

        sortButtons.forEach(btn => {
            btn.addEventListener("click", (e) => {
                currentSort = e.target.dataset.sort;
                updateDisplay();
            });
        });

        console.log("Event listeners attached!");
    };

    const init = () => {
        setupEventListeners();
        updateDisplay();
        console.log("RecipeApp ready!");
    };

    return { init };
})();

document.addEventListener("DOMContentLoaded", RecipeApp.init);
