
export const circleTargets = [
    {
        id: "luas",
        label: "Luas",
        description: "Menghitung luas lingkaran",
        inputs: ["jariJari"],
        unit: "cm²"
    },
    {
        id: "keliling",
        label: "Keliling",
        description: "Menghitung keliling lingkaran",
        inputs: ["jariJari"],
        unit: "cm"
    },
    {
        id: "diameter",
        label: "Diameter",
        description: "Menghitung diameter berdasarkan jari-jari",
        inputs: ["jariJari"],
        unit: "cm"
    },
    {
        id: "jariJari-diameter",
        label: "Jari-jari dari diameter",
        description: "Mencari jari-jari berdasarkan diameter",
        inputs: ["diameter"],
        unit: "cm"
    },
    {
        id: "jariJari-keliling",
        label: "Jari-jari dari keliling",
        description: "Mencari jari-jari berdasarkan keliling",
        inputs: ["keliling"],
        unit: "cm"
    },
    {
        id: "jariJari-luas",
        label: "Jari-jari dari luas",
        description: "Mencari jari-jari berdasarkan luas",
        inputs: ["luas"],
        unit: "cm"
    }
];

export const circleInputs = [
    {
        id: "jariJari",
        label: "Jari-jari",
        placeholder: "Masukkan panjang jari-jari",
        unit: "cm"
    },
    {
        id: "diameter",
        label: "Diameter",
        placeholder: "Masukkan panjang diameter",
        unit: "cm"
    },
    {
        id: "luas",
        label: "Luas",
        placeholder: "Masukkan luas lingkaran",
        unit: "cm²"
    },
    {
        id: "keliling",
        label: "Keliling",
        placeholder: "Masukkan keliling lingkaran",
        unit: "cm"
    }
];

export function calculateCircle(target, values) {
    const {
        jariJari,
        diameter,
        luas,
        keliling
    } = values;

    let value;
    let formula;
    let steps = [];

    const pi = Math.PI;

    switch (target) {

        case "luas":
            value = pi * jariJari ** 2;
            formula = "L = π × r²";

            steps = [
                "Rumus luas lingkaran adalah L = π × r².",
                `L = π × ${jariJari}²`,
                `L = π × ${jariJari ** 2}`,
                `L = ${value}`
            ];
            break;

        case "keliling":
            value = 2 * pi * jariJari;
            formula = "K = 2 × π × r";

            steps = [
                "Rumus keliling lingkaran adalah K = 2 × π × r.",
                `K = 2 × π × ${jariJari}`,
                `K = ${value}`
            ];
            break;

        case "diameter":
            value = 2 * jariJari;
            formula = "d = 2 × r";

            steps = [
                "Rumus diameter lingkaran adalah d = 2 × r.",
                `d = 2 × ${jariJari}`,
                `d = ${value}`
            ];
            break;

        case "jariJari-diameter":
            value = diameter / 2;
            formula = "r = d ÷ 2";

            steps = [
                "Rumus diameter lingkaran adalah d = 2 × r.",
                "Untuk mencari jari-jari, gunakan r = d ÷ 2.",
                `r = ${diameter} ÷ 2`,
                `r = ${value}`
            ];
            break;

        case "jariJari-keliling":
            value = keliling / (2 * pi);
            formula = "r = K ÷ (2 × π)";

            steps = [
                "Rumus keliling lingkaran adalah K = 2 × π × r.",
                "Untuk mencari jari-jari, gunakan r = K ÷ (2 × π).",
                `r = ${keliling} ÷ (2 × π)`,
                `r = ${value}`
            ];
            break;

        case "jariJari-luas":
            value = Math.sqrt(luas / pi);
            formula = "r = √(L ÷ π)";

            steps = [
                "Rumus luas lingkaran adalah L = π × r².",
                "Untuk mencari jari-jari, gunakan r = √(L ÷ π).",
                `r = √(${luas} ÷ π)`,
                `r = ${value}`
            ];
            break;

        default:
            throw new Error("Target perhitungan lingkaran tidak ditemukan.");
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