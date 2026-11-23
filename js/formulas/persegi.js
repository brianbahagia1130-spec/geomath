
export const squareTargets = [
    {
        id: "luas",
        label: "Luas",
        description: "Menghitung luas persegi",
        inputs: ["sisi"],
        unit: "cm²"
    },
    {
        id: "keliling",
        label: "Keliling",
        description: "Menghitung keliling persegi",
        inputs: ["sisi"],
        unit: "cm"
    },
    {
        id: "sisi-luas",
        label: "Sisi dari luas",
        description: "Mencari panjang sisi berdasarkan luas",
        inputs: ["luas"],
        unit: "cm"
    },
    {
        id: "sisi-keliling",
        label: "Sisi dari keliling",
        description: "Mencari panjang sisi berdasarkan keliling",
        inputs: ["keliling"],
        unit: "cm"
    },
    {
        id: "sisi-diagonal",
        label: "Sisi dari diagonal",
        description: "Mencari sisi berdasarkan diagonal",
        inputs: ["diagonal"],
        unit: "cm"
    },
    {
        id: "diagonal",
        label: "Diagonal",
        description: "Menghitung diagonal persegi",
        inputs: ["sisi"],
        unit: "cm"
    }
];


export const squareInputs = [
    {
        id: "sisi",
        label: "Panjang sisi",
        placeholder: "Masukkan panjang sisi",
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


export function calculateSquare(target, values) {
    const { sisi, luas, keliling, diagonal } = values;

    let value;
    let formula;
    let steps = [];

    switch (target) {

        case "luas":
            value = sisi ** 2;
            formula = "L = s × s";

            steps = [
                "Rumus luas persegi adalah L = s × s.",
                `L = ${sisi} × ${sisi}`,
                `L = ${value}`
            ];
            break;


        case "keliling":
            value = 4 * sisi;
            formula = "K = 4 × s";

            steps = [
                "Rumus keliling persegi adalah K = 4 × s.",
                `K = 4 × ${sisi}`,
                `K = ${value}`
            ];
            break;


        case "sisi-luas":
            value = Math.sqrt(luas);
            formula = "s = √L";

            steps = [
                "Rumus luas persegi adalah L = s².",
                "Untuk mencari sisi, gunakan s = √L.",
                `s = √${luas}`,
                `s = ${value}`
            ];
            break;


        case "sisi-keliling":
            value = keliling / 4;
            formula = "s = K ÷ 4";

            steps = [
                "Rumus keliling persegi adalah K = 4 × s.",
                "Untuk mencari sisi, gunakan s = K ÷ 4.",
                `s = ${keliling} ÷ 4`,
                `s = ${value}`
            ];
            break;


        case "sisi-diagonal":
            value = diagonal / Math.sqrt(2);
            formula = "s = d ÷ √2";

            steps = [
                "Rumus diagonal persegi adalah d = s × √2.",
                "Untuk mencari sisi, gunakan s = d ÷ √2.",
                `s = ${diagonal} ÷ √2`,
                `s = ${value}`
            ];
            break;


        case "diagonal":
            value = sisi * Math.sqrt(2);
            formula = "d = s × √2";

            steps = [
                "Rumus diagonal persegi adalah d = s × √2.",
                `d = ${sisi} × √2`,
                `d = ${value}`
            ];
            break;


        default:
            throw new Error("Target perhitungan persegi tidak ditemukan.");
    }


    if (!Number.isFinite(value) || value <= 0) {
        throw new Error("Hasil perhitungan tidak valid.");
    }


    const unit = [
        "luas"
    ].includes(target) ? "cm²" : "cm";


    return {
        value,
        unit,
        formula,
        steps
    };
}
