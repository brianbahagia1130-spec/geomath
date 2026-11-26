
// =========================================
// TRIANGLE TYPES
// =========================================

export const triangleTypes = [
    // -----------------------------------------
    // BERDASARKAN PANJANG SISI
    // -----------------------------------------

    {
        id: "sama-sisi",
        name: "Segitiga Sama Sisi",
        category: "sisi",
        description: "Ketiga sisinya sama panjang.",
        inputs: [
            { id: "sisi", label: "Panjang sisi", unit: "cm" }
        ],
        targets: [
            { id: "luas", label: "Luas", inputs: ["sisi"] },
            { id: "keliling", label: "Keliling", inputs: ["sisi"] },
            { id: "tinggi", label: "Tinggi", inputs: ["sisi"] }
        ]
    },

    {
        id: "sama-kaki",
        name: "Segitiga Sama Kaki",
        category: "sisi",
        description: "Dua sisinya memiliki panjang yang sama.",
        inputs: [
            { id: "sisiSama", label: "Panjang sisi yang sama", unit: "cm" },
            { id: "alas", label: "Panjang alas", unit: "cm" }
        ],
        targets: [
            { id: "luas", label: "Luas", inputs: ["sisiSama", "alas"] },
            { id: "keliling", label: "Keliling", inputs: ["sisiSama", "alas"] },
            { id: "tinggi", label: "Tinggi", inputs: ["sisiSama", "alas"] }
        ]
    },

    {
        id: "sembarang",
        name: "Segitiga Sembarang",
        category: "sisi",
        description: "Ketiga sisinya memiliki panjang berbeda.",
        inputs: [
            { id: "sisiA", label: "Sisi A", unit: "cm" },
            { id: "sisiB", label: "Sisi B", unit: "cm" },
            { id: "sisiC", label: "Sisi C", unit: "cm" }
        ],
        targets: [
            { id: "luas", label: "Luas", inputs: ["sisiA", "sisiB", "sisiC"] },
            { id: "keliling", label: "Keliling", inputs: ["sisiA", "sisiB", "sisiC"] }
        ]
    },

    // -----------------------------------------
    // BERDASARKAN BESAR SUDUT
    // -----------------------------------------

    {
        id: "lancip",
        name: "Segitiga Lancip",
        category: "sudut",
        description: "Ketiga sudutnya kurang dari 90 derajat.",
        inputs: [
            { id: "sisiA", label: "Sisi A", unit: "cm" },
            { id: "sisiB", label: "Sisi B", unit: "cm" },
            { id: "sisiC", label: "Sisi C", unit: "cm" }
        ],
        targets: [
            { id: "luas", label: "Luas", inputs: ["sisiA", "sisiB", "sisiC"] },
            { id: "keliling", label: "Keliling", inputs: ["sisiA", "sisiB", "sisiC"] }
        ]
    },

    {
        id: "siku-siku",
        name: "Segitiga Siku-siku",
        category: "sudut",
        description: "Memiliki satu sudut tepat 90 derajat.",
        inputs: [
            { id: "alas", label: "Alas", unit: "cm" },
            { id: "tinggi", label: "Tinggi", unit: "cm" }
        ],
        targets: [
            { id: "luas", label: "Luas", inputs: ["alas", "tinggi"] },
            { id: "keliling", label: "Keliling", inputs: ["alas", "tinggi"] },
            { id: "sisiMiring", label: "Sisi miring", inputs: ["alas", "tinggi"] }
        ]
    },

    {
        id: "tumpul",
        name: "Segitiga Tumpul",
        category: "sudut",
        description: "Memiliki satu sudut lebih dari 90 derajat.",
        inputs: [
            { id: "sisiA", label: "Sisi A", unit: "cm" },
            { id: "sisiB", label: "Sisi B", unit: "cm" },
            { id: "sisiC", label: "Sisi C", unit: "cm" }
        ],
        targets: [
            { id: "luas", label: "Luas", inputs: ["sisiA", "sisiB", "sisiC"] },
            { id: "keliling", label: "Keliling", inputs: ["sisiA", "sisiB", "sisiC"] }
        ]
    }
];


// =========================================
// GET TRIANGLE TYPE
// =========================================

export function getTriangleType(typeId) {
    return triangleTypes.find(type => type.id === typeId);
}


// =========================================
// VALIDATE TRIANGLE SIDES
// =========================================

function validateTriangleSides(a, b, c) {
    if (a + b <= c || a + c <= b || b + c <= a) {
        throw new Error(
            "Panjang sisi tidak memenuhi syarat pembentukan segitiga."
        );
    }
}


// =========================================
// GET TRIANGLE SIDE CLASSIFICATION
// =========================================

function getAngleClassification(a, b, c) {
    const sides = [a, b, c].sort((x, y) => x - y);

    const [small, middle, large] = sides;

    const difference =
        large ** 2 - (small ** 2 + middle ** 2);

    const tolerance = 1e-9 * Math.max(1, large ** 2);

    if (Math.abs(difference) <= tolerance) {
        return "siku-siku";
    }

    return difference < 0 ? "lancip" : "tumpul";
}


// =========================================
// CALCULATE TRIANGLE
// =========================================

export function calculateTriangle(typeId, targetId, values) {
    const type = getTriangleType(typeId);

    if (!type) {
        throw new Error("Jenis segitiga tidak ditemukan.");
    }

    const get = key => values[key];

    let result;
    let formula;
    let steps = [];
    let unit = "cm";

    // -----------------------------------------
    // SAMA SISI
    // -----------------------------------------

    if (typeId === "sama-sisi") {
        const s = get("sisi");

        if (targetId === "luas") {
            result = (Math.sqrt(3) / 4) * s ** 2;
            formula = "L = (√3 / 4) × s²";
            steps = [
                `L = (√3 / 4) × ${s}²`,
                `L = ${result}`
            ];
            unit = "cm²";
        }

        else if (targetId === "keliling") {
            result = 3 * s;
            formula = "K = 3 × s";
            steps = [
                `K = 3 × ${s}`,
                `K = ${result}`
            ];
        }

        else if (targetId === "tinggi") {
            result = (Math.sqrt(3) / 2) * s;
            formula = "t = (√3 / 2) × s";
            steps = [
                `t = (√3 / 2) × ${s}`,
                `t = ${result}`
            ];
        }
    }

    // -----------------------------------------
    // SAMA KAKI
    // -----------------------------------------

    else if (typeId === "sama-kaki") {
        const a = get("sisiSama");
        const b = get("alas");

        if (2 * a <= b) {
            throw new Error(
                "Alas harus lebih pendek dari jumlah kedua sisi yang sama."
            );
        }

        const height = Math.sqrt(a ** 2 - (b / 2) ** 2);

        if (targetId === "tinggi") {
            result = height;
            formula = "t = √(s² - (a / 2)²)";
            steps = [
                `t = √(${a}² - (${b} / 2)²)`,
                `t = ${result}`
            ];
        }

        else if (targetId === "luas") {
            result = (b * height) / 2;
            formula = "L = ½ × alas × tinggi";
            steps = [
                `t = √(${a}² - (${b} / 2)²)`,
                `t = ${height}`,
                `L = ½ × ${b} × ${height}`,
                `L = ${result}`
            ];
            unit = "cm²";
        }

        else if (targetId === "keliling") {
            result = (2 * a) + b;
            formula = "K = 2 × sisi sama + alas";
            steps = [
                `K = 2 × ${a} + ${b}`,
                `K = ${result}`
            ];
        }
    }

    // -----------------------------------------
    // SEMBARANG, LANCIP, DAN TUMPUL
    // -----------------------------------------

    else if (
        ["sembarang", "lancip", "tumpul"].includes(typeId)
    ) {
        const a = get("sisiA");
        const b = get("sisiB");
        const c = get("sisiC");

        validateTriangleSides(a, b, c);

        if (typeId === "sembarang") {
            if (a === b || a === c || b === c) {
                throw new Error(
                    "Segitiga sembarang harus memiliki tiga sisi berbeda."
                );
            }
        }

        else {
            const classification = getAngleClassification(a, b, c);

            if (classification !== typeId) {
                throw new Error(
                    `Panjang sisi tersebut bukan segitiga ${type.name.toLowerCase()}.`
                );
            }
        }

        const perimeter = a + b + c;
        const semiPerimeter = perimeter / 2;

        const area = Math.sqrt(
            semiPerimeter *
            (semiPerimeter - a) *
            (semiPerimeter - b) *
            (semiPerimeter - c)
        );

        if (targetId === "luas") {
            result = area;
            formula = "L = √[s(s-a)(s-b)(s-c)]";
            steps = [
                `K = ${a} + ${b} + ${c} = ${perimeter}`,
                `s = ${perimeter} / 2 = ${semiPerimeter}`,
                `L = √[${semiPerimeter} × (${semiPerimeter}-${a}) × (${semiPerimeter}-${b}) × (${semiPerimeter}-${c})]`,
                `L = ${result}`
            ];
            unit = "cm²";
        }

        else if (targetId === "keliling") {
            result = perimeter;
            formula = "K = a + b + c";
            steps = [
                `K = ${a} + ${b} + ${c}`,
                `K = ${result}`
            ];
        }
    }

    // -----------------------------------------
    // SIKU-SIKU
    // -----------------------------------------

    else if (typeId === "siku-siku") {
        const a = get("alas");
        const b = get("tinggi");

        const hypotenuse = Math.sqrt(a ** 2 + b ** 2);

        if (targetId === "sisiMiring") {
            result = hypotenuse;
            formula = "c = √(a² + b²)";
            steps = [
                `c = √(${a}² + ${b}²)`,
                `c = ${result}`
            ];
        }

        else if (targetId === "luas") {
            result = (a * b) / 2;
            formula = "L = ½ × alas × tinggi";
            steps = [
                `L = ½ × ${a} × ${b}`,
                `L = ${result}`
            ];
            unit = "cm²";
        }

        else if (targetId === "keliling") {
            result = a + b + hypotenuse;
            formula = "K = alas + tinggi + sisi miring";
            steps = [
                `c = √(${a}² + ${b}²) = ${hypotenuse}`,
                `K = ${a} + ${b} + ${hypotenuse}`,
                `K = ${result}`
            ];
        }
    }

    else {
        throw new Error("Perhitungan tidak tersedia.");
    }

    if (!Number.isFinite(result) || result <= 0) {
        throw new Error("Hasil perhitungan tidak valid.");
    }

    return {
        value: result,
        unit,
        formula,
        steps
    };
}
