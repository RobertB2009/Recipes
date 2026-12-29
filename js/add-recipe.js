const ingredientsContainer = document.getElementById("ingredients");
const instructionsContainer = document.getElementById("instructions");

const addIngredientButton = document.getElementById("addIngredient");
const addInstructionButton = document.getElementById("addInstruction");

function parseAmount(value) {

    value = value.trim();

    if (!value) {
        return 0;
    }


    // =========================
    // NORMAL NUMBER
    // =========================

    if (!isNaN(value)) {
        return Number(value);
    }


    // =========================
    // FRACTION: "1/2"
    // =========================

    if (value.includes("/") && !value.includes(" ")) {

        const parts = value.split("/");

        if (parts.length === 2) {

            const numerator = Number(parts[0].trim());
            const denominator = Number(parts[1].trim());

            if (
                !isNaN(numerator) &&
                !isNaN(denominator) &&
                denominator !== 0
            ) {
                return numerator / denominator;
            }
        }
    }


    // =========================
    // MIXED FRACTION: "1 1/2"
    // =========================

    if (value.includes(" ")) {

        const parts = value.split(/\s+/);

        if (parts.length === 2 && parts[1].includes("/")) {

            const whole = Number(parts[0]);

            const fractionParts = parts[1].split("/");

            const numerator = Number(fractionParts[0]);
            const denominator = Number(fractionParts[1]);

            if (
                !isNaN(whole) &&
                !isNaN(numerator) &&
                !isNaN(denominator) &&
                denominator !== 0
            ) {
                return whole + (numerator / denominator);
            }
        }
    }


    // =========================
    // UNICODE FRACTIONS
    // =========================

    const unicodeFractions = {

        "½": 0.5,

        "⅓": 1 / 3,
        "⅔": 2 / 3,

        "¼": 0.25,
        "¾": 0.75,

        "⅕": 0.2,
        "⅖": 0.4,
        "⅗": 0.6,
        "⅘": 0.8,

        "⅙": 1 / 6,
        "⅚": 5 / 6,

        "⅛": 0.125,
        "⅜": 0.375,
        "⅝": 0.625,
        "⅞": 0.875
    };


    // =========================
    // MIXED UNICODE: "1½"
    // =========================

    for (const fraction in unicodeFractions) {

        if (value.includes(fraction)) {

            const whole =
                value.replace(fraction, "").trim();

            return (
                (Number(whole) || 0) +
                unicodeFractions[fraction]
            );
        }
    }


    return 0;
}


// =========================
// UNIT SELECTOR
// =========================

function createUnitHTML() {
    return `
        <select class="ingredient-unit">
            <option value="">Unit</option>

            <optgroup label="Volume">
                <option value="tsp">tsp</option>
                <option value="tbsp">tbsp</option>
                <option value="cup">cup</option>
                <option value="fl oz">fl oz</option>
                <option value="pint">pint</option>
                <option value="quart">quart</option>
                <option value="gallon">gallon</option>
                <option value="mL">mL</option>
                <option value="L">L</option>
            </optgroup>

            <optgroup label="Weight">
                <option value="oz">oz</option>
                <option value="lb">lb</option>
                <option value="g">g</option>
                <option value="kg">kg</option>
            </optgroup>

            <optgroup label="Other">
                <option value="whole">whole</option>
                <option value="pinch">pinch</option>
                <option value="dash">dash</option>
                <option value="package">package</option>
                <option value="can">can</option>
                <option value="jar">jar</option>
                <option value="bunch">bunch</option>
                <option value="slice">slice</option>
            </optgroup>

            <option value="custom">Custom...</option>
        </select>

        <input
            type="text"
            class="ingredient-custom-unit"
            placeholder="Custom unit"
            hidden
        >
    `;
}


// =========================
// SET UP UNIT SELECTOR
// =========================

function setupUnitSelector(row) {

    const unitSelect = row.querySelector(".ingredient-unit");
    const customUnit = row.querySelector(".ingredient-custom-unit");

    unitSelect.addEventListener("change", () => {

        if (unitSelect.value === "custom") {

            customUnit.hidden = false;
            customUnit.focus();

        } else {

            customUnit.hidden = true;
            customUnit.value = "";
        }
    });
}


// Set up the first ingredient row
setupUnitSelector(
    ingredientsContainer.querySelector(".ingredient-row")
);


// =========================
// ADD INGREDIENT
// =========================

addIngredientButton.addEventListener("click", () => {

    const row = document.createElement("div");

    row.className = "ingredient-row";

    row.innerHTML = `
        <input
    type="text"
    class="ingredient-amount"
    placeholder="1 or ½"
    inputmode="text"
>
        ${createUnitHTML()}

        <input
            type="text"
            class="ingredient-name"
            placeholder="ingredient"
        >
    `;

    ingredientsContainer.appendChild(row);

    setupUnitSelector(row);
});


// =========================
// ADD INSTRUCTION
// =========================

addInstructionButton.addEventListener("click", () => {

    const stepNumber =
        instructionsContainer.querySelectorAll(".instruction-row").length + 1;

    const row = document.createElement("div");

    row.className = "instruction-row";

    row.innerHTML = `
        <span>${stepNumber}</span>

        <textarea
            class="instruction"
            placeholder="Describe this step..."
            required
        ></textarea>
    `;

    instructionsContainer.appendChild(row);
});


// =========================
// FORM SUBMISSION
// =========================

const recipeForm = document.getElementById("recipeForm");

recipeForm.addEventListener("submit", (event) => {

    event.preventDefault();


    // =========================
    // BASIC INFORMATION
    // =========================

    const name =
        document.getElementById("recipeName").value.trim();

    const description =
        document.getElementById("description").value.trim();

    const category =
        document.getElementById("category").value;

    const servings =
        Number(document.getElementById("servings").value);

    const prepTime =
        Number(document.getElementById("prepTime").value) || 0;

    const cookTime =
        Number(document.getElementById("cookTime").value) || 0;

    const notes =
        document.getElementById("notes").value.trim();


    // =========================
    // INGREDIENTS
    // =========================

    const ingredientRows =
        ingredientsContainer.querySelectorAll(".ingredient-row");

    const ingredients = [];

    ingredientRows.forEach((row) => {

        const amount =
            row.querySelector(".ingredient-amount").value;

        const unitSelect =
            row.querySelector(".ingredient-unit");

        const customUnit =
            row.querySelector(".ingredient-custom-unit");

        const ingredientName =
            row.querySelector(".ingredient-name").value.trim();


        const unit =
            unitSelect.value === "custom"
                ? customUnit.value.trim()
                : unitSelect.value;


        // Ignore completely empty rows
        if (!amount && !unit && !ingredientName) {
            return;
        }


        ingredients.push({
            amount: parseAmount(amount),
            unit: unit,
            name: ingredientName
        });
    });


    // =========================
    // INSTRUCTIONS
    // =========================

    const instructionElements =
        instructionsContainer.querySelectorAll(".instruction");

    const instructions = [];

    instructionElements.forEach((element) => {

        const instruction =
            element.value.trim();

        if (instruction) {
            instructions.push(instruction);
        }
    });


    // =========================
    // CREATE ID
    // =========================

    const id = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");


    // =========================
    // CREATE RECIPE
    // =========================

    const recipe = {

        id: id,

        name: name,

        description: description,

        category: category,
        
        image: document.getElementById("recipeImage").value.trim() || "🍴",

        prepTime: prepTime,

        cookTime: cookTime,

        servings: servings,

        ingredients: ingredients,

        instructions: instructions,

        tags: [],

        favorite: false,

        notes: notes
    };


    // =========================
    // JSON OUTPUT
    // =========================

    const jsonResult =
        document.getElementById("jsonResult");

    const jsonOutput =
        document.getElementById("jsonOutput");

    const copyJsonButton =
        document.getElementById("copyJson");


    const formattedJson =
        JSON.stringify(recipe, null, 4);


    jsonOutput.value = formattedJson;

    jsonResult.hidden = false;


    jsonResult.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });


    // =========================
    // COPY JSON
    // =========================

    copyJsonButton.onclick = async () => {

        try {

            await navigator.clipboard.writeText(formattedJson);

            copyJsonButton.textContent = "✓ Copied!";

            setTimeout(() => {
                copyJsonButton.textContent = "📋 Copy JSON";
            }, 2000);

        } catch (error) {

            jsonOutput.select();

            document.execCommand("copy");

            copyJsonButton.textContent = "✓ Copied!";

            setTimeout(() => {
                copyJsonButton.textContent = "📋 Copy JSON";
            }, 2000);
        }
    };

});