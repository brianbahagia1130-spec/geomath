
import {
    shapes,
    getShape,
    getInputs,
    calculate,
    calculateSmart,
    formatNumber
} from "./calculator.js";


// =========================================
// DOM ELEMENTS
// =========================================

const shapeGrid = document.getElementById("shapeGrid");
const shapeSearch = document.getElementById("shapeSearch");
const shapeEmpty = document.getElementById("shapeEmpty");

const categoryTabs = document.querySelectorAll(".category-tab");

const selectedShapeTitle = document.getElementById("selectedShapeTitle");
const selectedShapeSubtitle = document.getElementById("selectedShapeSubtitle");

const calculatorPlaceholder = document.getElementById("calculatorPlaceholder");
const calculatorTools = document.getElementById("calculatorTools");

const modeButtons = document.querySelectorAll(".mode-button");

const modelAForm = document.getElementById("modelAForm");
const modelBForm = document.getElementById("modelBForm");

const targetSelect = document.getElementById("targetSelect");

const modelAInputs = document.getElementById("modelAInputs");
const modelBInputs = document.getElementById("modelBInputs");

const resultArea = document.getElementById("resultArea");
const formError = document.getElementById("formError");


// =========================================
// APPLICATION STATE
// =========================================

let selectedCategory = "2d";
let selectedShape = null;
let selectedMode = "a";


// =========================================
// HELPER FUNCTIONS
// =========================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];
    });
}


function showError(message) {
    formError.textContent = message;
    formError.classList.remove("hidden");
}


function clearError() {
    formError.textContent = "";
    formError.classList.add("hidden");
}


function clearResult() {
    resultArea.innerHTML = "";
    resultArea.classList.add("hidden");
}


function getFormattedInputValues(container) {
    const inputs = container.querySelectorAll("input");

    const values = {};

    inputs.forEach(input => {
        const rawValue = input.value.trim();

        if (rawValue === "") return;

        const value = Number(rawValue);

        if (!Number.isFinite(value) || value <= 0) {
            throw new Error(
                `${input.dataset.label} harus berupa angka positif.`
            );
        }

        values[input.name] = value;
    });

    return values;
}


// =========================================
// SHAPE CATALOG
// =========================================

function renderShapes() {
    const keyword = shapeSearch.value
        .trim()
        .toLowerCase();

    const filteredShapes = shapes.filter(shape => {

        const matchesCategory = shape.category === selectedCategory;

        const searchableText = [
            shape.name,
            shape.english,
            shape.id,
            shape.description
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(keyword);

        return matchesCategory && matchesSearch;
    });


    shapeGrid.innerHTML = "";


    filteredShapes.forEach(shape => {

        const card = document.createElement("button");

        card.type = "button";

        card.className = "shape-card";

        card.dataset.shape = shape.id;

        card.disabled = !shape.available;

        if (selectedShape === shape.id) {
            card.classList.add("selected");
        }


        card.innerHTML = `
            <span class="shape-visual">
                <span class="shape-icon">${escapeHTML(shape.icon)}</span>
            </span>

            <span class="shape-name">
                ${escapeHTML(shape.name)}
            </span>

            <span class="shape-description">
                ${escapeHTML(shape.english)}
            </span>

            <span class="shape-status ${shape.available ? "" : "coming"}">
                ${shape.available ? "Available" : "Coming Soon"}
            </span>
        `;


        if (shape.available) {
            card.addEventListener("click", () => {
                selectShape(shape.id);
            });
        }


        shapeGrid.appendChild(card);
    });


    shapeEmpty.classList.toggle(
        "hidden",
        filteredShapes.length !== 0
    );
}


// =========================================
// SELECT SHAPE
// =========================================

function selectShape(shapeId) {
    const shape = getShape(shapeId);

    if (!shape || !shape.available) return;

    selectedShape = shapeId;

    selectedShapeTitle.textContent = shape.name;

    selectedShapeSubtitle.textContent = shape.description;


    calculatorPlaceholder.classList.add("hidden");
    calculatorTools.classList.remove("hidden");


    renderShapes();
    renderTargetOptions();
    renderModelAInputs();
    renderModelBInputs();

    clearResult();
    clearError();

    setMode("a");


    if (window.innerWidth <= 900) {
        document.getElementById("calculatorPanel").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}


// =========================================
// CATEGORY SWITCHING
// =========================================

categoryTabs.forEach(tab => {

    tab.addEventListener("click", () => {

        selectedCategory = tab.dataset.category;

        categoryTabs.forEach(item => {
            const active = item === tab;

            item.classList.toggle("active", active);

            item.setAttribute(
                "aria-selected",
                String(active)
            );
        });


        shapeSearch.value = "";

        selectedShape = null;

        calculatorPlaceholder.classList.remove("hidden");
        calculatorTools.classList.add("hidden");

        selectedShapeTitle.textContent = "Pilih bangun terlebih dahulu";
        selectedShapeSubtitle.textContent = "Hasil perhitungan akan muncul di sini.";

        clearResult();
        clearError();

        renderShapes();
    });

});


// =========================================
// SEARCH
// =========================================

shapeSearch.addEventListener("input", renderShapes);


document.addEventListener("keydown", event => {

    if (
        event.key === "/" &&
        !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
    ) {
        event.preventDefault();
        shapeSearch.focus();
    }

    if (event.key === "Escape" && document.activeElement === shapeSearch) {
        shapeSearch.value = "";
        renderShapes();
        shapeSearch.blur();
    }

});


// =========================================
// TARGET OPTIONS - MODEL A
// =========================================

function renderTargetOptions() {
    const shape = getShape(selectedShape);

    targetSelect.innerHTML = "";

    shape.targets.forEach(target => {

        const option = document.createElement("option");

        option.value = target.id;
        option.textContent = target.label;

        targetSelect.appendChild(option);
    });
}


// =========================================
// INPUT GENERATOR
// =========================================

function createInputField(input, optional = false) {

    const wrapper = document.createElement("div");

    wrapper.className = "input-field";


    const label = document.createElement("label");

    label.textContent = `${input.label} (${input.unit})`;


    const field = document.createElement("input");

    field.type = "number";
    field.name = input.id;
    field.dataset.label = input.label;

    field.min = "0";
    field.step = "any";

    field.placeholder = optional
        ? "Kosongkan jika belum diketahui"
        : input.placeholder;

    field.required = !optional;


    label.htmlFor = `${optional ? "smart" : "target"}-${input.id}`;

    field.id = label.htmlFor;


    const hint = document.createElement("small");

    hint.textContent = optional
        ? "Opsional"
        : `Masukkan nilai ${input.label.toLowerCase()}`;


    wrapper.append(label, field, hint);

    return wrapper;
}


// =========================================
// MODEL A INPUTS
// =========================================

function renderModelAInputs() {

    if (!selectedShape) return;

    const requiredInputs = getInputs(
        selectedShape,
        targetSelect.value
    );


    modelAInputs.innerHTML = "";


    requiredInputs.forEach(input => {

        modelAInputs.appendChild(
            createInputField(input, false)
        );

    });

}


targetSelect.addEventListener("change", () => {

    renderModelAInputs();

    clearError();
    clearResult();

});


// =========================================
// MODEL B INPUTS
// =========================================

function renderModelBInputs() {

    if (!selectedShape) return;

    const shape = getShape(selectedShape);

    modelBInputs.innerHTML = "";


    shape.inputs.forEach(input => {

        modelBInputs.appendChild(
            createInputField(input, true)
        );

    });

}


// =========================================
// MODE SWITCH
// =========================================

function setMode(mode) {

    selectedMode = mode;

    modeButtons.forEach(button => {

        const active = button.dataset.mode === mode;

        button.classList.toggle("active", active);

        button.setAttribute(
            "aria-selected",
            String(active)
        );

    });


    modelAForm.classList.toggle(
        "hidden",
        mode !== "a"
    );

    modelBForm.classList.toggle(
        "hidden",
        mode !== "b"
    );


    clearResult();
    clearError();
}


modeButtons.forEach(button => {

    button.addEventListener("click", () => {
        setMode(button.dataset.mode);
    });

});


// =========================================
// RENDER RESULT
// =========================================

function renderResult(result, shapeName) {

    clearResult();


    const card = document.createElement("div");

    card.className = "result-card";


    const label = document.createElement("p");

    label.className = "result-label";
    label.textContent = result.label;


    const value = document.createElement("p");

    value.className = "result-value";
    value.textContent = `${formatNumber(result.value)} ${result.unit}`;


    const description = document.createElement("p");

    description.className = "result-description";
    description.textContent = `Hasil perhitungan ${shapeName}`;


    card.append(label, value, description);


    const solution = document.createElement("div");

    solution.className = "solution-section";


    const heading = document.createElement("h4");

    heading.textContent = "Step-by-step solution";


    const formula = document.createElement("div");

    formula.className = "formula-box";
    formula.textContent = result.formula;


    const steps = document.createElement("ol");

    steps.className = "steps-list";


    result.steps.forEach(step => {

        const item = document.createElement("li");

        item.textContent = step;

        steps.appendChild(item);

    });


    solution.append(heading, formula, steps);


    resultArea.append(card, solution);

    resultArea.classList.remove("hidden");

}


// =========================================
// MODEL A SUBMISSION
// =========================================

modelAForm.addEventListener("submit", event => {

    event.preventDefault();

    clearError();
    clearResult();


    try {

        const values = getFormattedInputValues(modelAInputs);

        const result = calculate(
            selectedShape,
            targetSelect.value,
            values
        );


        const shape = getShape(selectedShape);

        renderResult(result, shape.name);

    } catch (error) {

        showError(error.message);

    }

});


// =========================================
// MODEL B RESULT
// =========================================

function renderSmartResults(results, shapeName) {

    clearResult();


    const heading = document.createElement("h4");

    heading.textContent = "Possible results";


    const intro = document.createElement("p");

    intro.className = "result-description";

    intro.textContent =
        `${results.length} variabel berhasil ditemukan pada ${shapeName}.`;


    const list = document.createElement("div");

    list.className = "smart-result-list";


    const solution = document.createElement("div");

    solution.className = "smart-solution";


    results.forEach((result, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "smart-result-item";


        const name = document.createElement("strong");

        name.textContent = result.label;


        const value = document.createElement("span");

        value.textContent =
            `${formatNumber(result.value)} ${result.unit}`;


        button.append(name, value);


        button.addEventListener("click", () => {

            const items = list.querySelectorAll(".smart-result-item");

            items.forEach(item => {
                item.classList.remove("selected");
            });

            button.classList.add("selected");


            const resultData = {
                ...result
            };

            renderSolutionOnly(resultData, solution);

        });


        list.appendChild(button);


        if (index === 0) {
            button.click();
        }

    });


    resultArea.append(heading, intro, list, solution);

    resultArea.classList.remove("hidden");

}


// =========================================
// MODEL B SOLUTION
// =========================================

function renderSolutionOnly(result, container) {

    container.innerHTML = "";


    const heading = document.createElement("h4");

    heading.textContent = `${result.label} — Solution`;


    const formula = document.createElement("div");

    formula.className = "formula-box";
    formula.textContent = result.formula;


    const steps = document.createElement("ol");

    steps.className = "steps-list";


    result.steps.forEach(step => {

        const item = document.createElement("li");

        item.textContent = step;

        steps.appendChild(item);

    });


    container.append(heading, formula, steps);

}


// =========================================
// MODEL B SUBMISSION
// =========================================

modelBForm.addEventListener("submit", event => {

    event.preventDefault();

    clearError();
    clearResult();


    try {

        const values = getFormattedInputValues(modelBInputs);

        if (Object.keys(values).length === 0) {
            throw new Error(
                "Masukkan minimal satu nilai yang diketahui."
            );
        }


        const results = calculateSmart(
            selectedShape,
            values
        );


        const shape = getShape(selectedShape);

        renderSmartResults(results, shape.name);

    } catch (error) {

        showError(error.message);

    }

});


// =========================================
// NAVIGATION ACTIVE STATE
// =========================================

const navLinks = document.querySelectorAll(
    ".desktop-nav .nav-link, .mobile-nav a"
);

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// =========================================
// INITIALIZATION
// =========================================

function initializeApp() {

    renderShapes();

    console.log("GeoMath Calculator v1.1.0 initialized.");

}


initializeApp();
