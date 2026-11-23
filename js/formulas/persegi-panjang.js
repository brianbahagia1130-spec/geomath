
export const rectangleTargets = [
    {
        id: "luas",
        label: "Luas",
        description: "Menghitung luas persegi panjang",
        inputs: ["panjang", "lebar"],
        unit: "cm²"
    },
    {
        id: "keliling",
        label: "Keliling",
        description: "Menghitung keliling persegi panjang",
        inputs: ["panjang", "lebar"],
        unit: "cm"
    },
    {
        id: "panjang-keliling",
        label: "Panjang dari keliling",
        description: "Mencari panjang berdasarkan keliling dan lebar",
        inputs: ["keliling", "lebar"],
        unit: "cm"
    },
    {
        id: "lebar-keliling",
        label: "Lebar dari keliling",
        description: "Mencari lebar berdasarkan keliling dan panjang",
        inputs: ["keliling", "panjang"],
        unit: "cm"
    },
    {
        id: "panjang-luas",
        label: "Panjang dari luas",
        description: "Mencari panjang berdasarkan luas dan lebar",
        inputs: ["luas", "lebar"],
        unit: "cm"
    },
    {
        id: "lebar-luas",
        label: "Lebar dari luas",
        description: "Mencari lebar berdasarkan luas dan panjang",
        inputs: ["luas", "panjang"],
        unit: "cm"
    },
    {
        id: "diagonal",
        label: "Diagonal",
        description: "Menghitung diagonal persegi panjang",
        inputs: ["panjang", "lebar"],
        unit: "cm"
    },
    {
        id: "panjang-diagonal",
        label: "Panjang dari diagonal",
        description: "Mencari panjang berdasarkan diagonal dan lebar",
        inputs: ["diagonal", "lebar"],
        unit: "cm"
    },
    {
        id: "lebar-diagonal",
        label: "Lebar dari diagonal",
        description: "Mencari lebar berdasarkan diagonal dan panjang",
        inputs: ["diagonal", "panjang"],
        unit: "cm"
    }
];


export const rectangleInputs = [
    {
        id: "panjang",
        label: "Panjang",
        placeholder: "Masukkan panjang",
        unit: "cm"
    },
    {
        id: "lebar",
        label: "Lebar",
        placeholder: "Masukkan lebar",
        unit: "cm"
    },
    {
        id: "luas",
        label: "Luas",
        placeholder: "Masukkan luas",
        unit: "cm²"
    },
    {
        id: "keliling",
        label: "Keliling",
        placeholder: "Masukkan keliling",
        unit: "cm"
    },
    {
        id: "diagonal",
        label: "Diagonal",
        placeholder: "Masukkan diagonal",
        unit: "cm"
    }
];


export function calculateRectangle(target, values) {
    const {
        panjang,
        lebar,
        luas,
        keliling,
        diagonal
    } = values;

    let value;
    let formula;
    let steps = [];


    switch (target) {

        case "luas":
            value = panjang * lebar;
            formula = "L = p × l";

            steps = [
                "Rumus luas persegi panjang adalah L = p × l.",
                `L = ${panjang} × ${lebar}`,
                `L = ${value}`
            ];
            break;


        case "keliling":
            value = 2 * (panjang + lebar);
            formula = "K = 2 × (p + l)";

            steps = [
                "Rumus keliling persegi panjang adalah K = 2 × (p + l).",
                `K = 2 × (${panjang} + ${lebar})`,
                `K = ${value}`
            ];
            break;


        case "panjang-keliling":
            value = (keliling / 2) - lebar;
            formula = "p = (K ÷ 2) - l";

            steps = [
                "Rumus keliling adalah K = 2 × (p + l).",
                "Untuk mencari panjang, gunakan p = (K ÷ 2) - l.",
                `p = (${keliling} ÷ 2) - ${lebar}`,
                `p = ${value}`
            ];
            break;


        case "lebar-keliling":
            value = (keliling / 2) - panjang;
            formula = "l = (K ÷ 2) - p";

            steps = [
                "Rumus keliling adalah K = 2 × (p + l).",
                "Untuk mencari lebar, gunakan l = (K ÷ 2) - p.",
                `l = (${keliling} ÷ 2) - ${panjang}`,
                `l = ${value}`
            ];
            break;


        case "panjang-luas":
            value = luas / lebar;
            formula = "p = L ÷ l";

            steps = [
                "Rumus luas adalah L = p × l.",
                "Untuk mencari panjang, gunakan p = L ÷ l.",
                `p = ${luas} ÷ ${lebar}`,
                `p = ${value}`
            ];
            break;


        case "lebar-luas":
            value = luas / panjang;
            formula = "l = L ÷ p";

            steps = [
                "Rumus luas adalah L = p × l.",
                "Untuk mencari lebar, gunakan l = L ÷ p.",
                `l = ${luas} ÷ ${panjang}`,
                `l = ${value}`
            ];
            break;


        case "diagonal":
            value = Math.sqrt(panjang ** 2 + lebar ** 2);
            formula = "d = √(p² + l²)";

            steps = [
                "Gunakan teorema Pythagoras untuk mencari diagonal.",
                "Rumusnya adalah d = √(p² + l²).",
                `d = √(${panjang}² + ${lebar}²)`,
                `d = ${value}`
            ];
            break;


        case "panjang-diagonal":
            value = Math.sqrt(diagonal ** 2 - lebar ** 2);
            formula = "p = √(d² - l²)";

            steps = [
                "Gunakan teorema Pythagoras.",
                "Rumus panjang adalah p = √(d² - l²).",
                `p = √(${diagonal}² - ${lebar}²)`,
                `p = ${value}`
            ];
            break;


        case "lebar-diagonal":
            value = Math.sqrt(diagonal ** 2 - panjang ** 2);
            formula = "l = √(d² - p²)";

            steps = [
                "Gunakan teorema Pythagoras.",
                "Rumus lebar adalah l = √(d² - p²).",
                `l = √(${diagonal}² - ${panjang}²)`,
                `l = ${value}`
            ];
            break;


        default:
            throw new Error("Target perhitungan persegi panjang tidak ditemukan.");
    }


    if (!Number.isFinite(value) || value <= 0) {
        throw new Error(
            "Data yang dimasukkan tidak menghasilkan ukuran geometri yang valid."
        );
    }


    const unit = target === "luas" ? "cm²" : "cm";


    return {
        value,
        unit,
        formula,
        steps
    };
}
