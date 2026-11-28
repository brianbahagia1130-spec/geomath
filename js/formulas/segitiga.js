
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
            { id: "sisi", label: "Panjang sisi", unit: "cm" },
            { id: "luas", label: "Luas", unit: "cm²" },
            { id: "keliling", label: "Keliling", unit: "cm" },
            { id: "tinggi", label: "Tinggi", unit: "cm" }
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
            { id: "alas", label: "Panjang alas", unit: "cm" },
            { id: "tinggi", label: "Tinggi", unit: "cm" },
            { id: "luas", label: "Luas", unit: "cm²" },
            { id: "keliling", label: "Keliling", unit: "cm" }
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
            { id: "sisiC", label: "Sisi C", unit: "cm" },
            { id: "luas", label: "Luas", unit: "cm²" },
            { id: "keliling", label: "Keliling", unit: "cm" }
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
            { id: "sisiC", label: "Sisi C", unit: "cm" },
            { id: "luas", label: "Luas", unit: "cm²" },
            { id: "keliling", label: "Keliling", unit: "cm" }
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
            { id: "tinggi", label: "Tinggi", unit: "cm" },
            { id: "sisiMiring", label: "Sisi miring", unit: "cm" },
            { id: "luas", label: "Luas", unit: "cm²" },
            { id: "keliling", label: "Keliling", unit: "cm" }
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
            { id: "sisiC", label: "Sisi C", unit: "cm" },
            { id: "luas", label: "Luas", unit: "cm²" },
            { id: "keliling", label: "Keliling", unit: "cm" }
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


// =========================================
// TRIANGLE - SMART CALCULATION (MODEL B)
// =========================================

function isClose(a, b) {
    return Math.abs(a - b) <=
        1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
}

function checkKnownValue(values, key, expected) {
    if (values[key] === undefined) return;

    if (!isClose(values[key], expected)) {
        throw new Error(
            `Data ${key} tidak konsisten dengan variabel lainnya.`
        );
    }
}

export function solveTriangleSmart(typeId, values) {
    const type = getTriangleType(typeId);

    if (!type) {
        throw new Error("Jenis segitiga tidak ditemukan.");
    }

    for (const [key, value] of Object.entries(values)) {
        if (!Number.isFinite(value) || value <= 0) {
            throw new Error(`${key} harus berupa angka positif.`);
        }
    }

    const v = { ...values };

    // -----------------------------------------
    // SAMA SISI
    // -----------------------------------------

    if (typeId === "sama-sisi") {
        let s = v.sisi;

        if (s === undefined && v.keliling !== undefined) {
            s = v.keliling / 3;
        }

        if (s === undefined && v.luas !== undefined) {
            s = Math.sqrt(4 * v.luas / Math.sqrt(3));
        }

        if (s === undefined && v.tinggi !== undefined) {
            s = 2 * v.tinggi / Math.sqrt(3);
        }

        if (s === undefined) {
            throw new Error(
                "Masukkan minimal satu variabel: sisi, luas, keliling, atau tinggi."
            );
        }

        v.sisi = s;

        const area = calculateTriangle(typeId, "luas", v);
        const perimeter = calculateTriangle(typeId, "keliling", v);
        const height = calculateTriangle(typeId, "tinggi", v);

        checkKnownValue(v, "luas", area.value);
        checkKnownValue(v, "keliling", perimeter.value);
        checkKnownValue(v, "tinggi", height.value);
    }

    // -----------------------------------------
    // SAMA KAKI
    // -----------------------------------------

    else if (typeId === "sama-kaki") {
        let a = v.sisiSama;
        let b = v.alas;

        if (a !== undefined && b !== undefined) {
            // Kedua sisi sudah diketahui.
        }

        else if (b !== undefined && v.tinggi !== undefined) {
            a = Math.sqrt(v.tinggi ** 2 + (b / 2) ** 2);
        }

        else if (a !== undefined && v.tinggi !== undefined) {
            const inside = a ** 2 - v.tinggi ** 2;

            if (inside <= 0) {
                throw new Error("Tinggi tidak valid untuk panjang sisi tersebut.");
            }

            b = 2 * Math.sqrt(inside);
        }

        else if (v.keliling !== undefined && b !== undefined) {
            a = (v.keliling - b) / 2;
        }

        else if (v.keliling !== undefined && a !== undefined) {
            b = v.keliling - 2 * a;
        }

        else if (v.luas !== undefined && b !== undefined) {
            const height = 2 * v.luas / b;
            a = Math.sqrt(height ** 2 + (b / 2) ** 2);
        }

        else {
            throw new Error(
                "Masukkan kombinasi yang cukup, misalnya sisi sama + alas, alas + tinggi, atau keliling + alas."
            );
        }

        if (!Number.isFinite(a) || !Number.isFinite(b) || a <= 0 || b <= 0) {
            throw new Error("Kombinasi variabel menghasilkan ukuran yang tidak valid.");
        }

        v.sisiSama = a;
        v.alas = b;

        const area = calculateTriangle(typeId, "luas", v);
        const perimeter = calculateTriangle(typeId, "keliling", v);
        const height = calculateTriangle(typeId, "tinggi", v);

        checkKnownValue(v, "luas", area.value);
        checkKnownValue(v, "keliling", perimeter.value);
        checkKnownValue(v, "tinggi", height.value);
    }

    // -----------------------------------------
    // SIKU-SIKU
    // -----------------------------------------

    else if (typeId === "siku-siku") {
        let a = v.alas;
        let b = v.tinggi;
        let c = v.sisiMiring;

        if (a !== undefined && b !== undefined) {
            // Kedua kaki sudah diketahui.
        }

        else if (a !== undefined && v.luas !== undefined) {
            b = 2 * v.luas / a;
        }

        else if (b !== undefined && v.luas !== undefined) {
            a = 2 * v.luas / b;
        }

        else if (a !== undefined && c !== undefined) {
            const inside = c ** 2 - a ** 2;

            if (inside <= 0) {
                throw new Error("Sisi miring harus lebih panjang dari alas.");
            }

            b = Math.sqrt(inside);
        }

        else if (b !== undefined && c !== undefined) {
            const inside = c ** 2 - b ** 2;

            if (inside <= 0) {
                throw new Error("Sisi miring harus lebih panjang dari tinggi.");
            }

            a = Math.sqrt(inside);
        }

        else if (a !== undefined && v.keliling !== undefined) {
            const q = v.keliling - a;

            b = (q ** 2 - a ** 2) / (2 * q);
        }

        else if (b !== undefined && v.keliling !== undefined) {
            const q = v.keliling - b;

            a = (q ** 2 - b ** 2) / (2 * q);
        }

        else {
            throw new Error(
                "Masukkan kombinasi yang cukup, misalnya alas + tinggi, alas + luas, atau alas + sisi miring."
            );
        }

        if (!Number.isFinite(a) || !Number.isFinite(b) || a <= 0 || b <= 0) {
            throw new Error("Kombinasi variabel menghasilkan ukuran yang tidak valid.");
        }

        const calculated = calculateTriangle(typeId, "sisiMiring", {
            alas: a,
            tinggi: b
        });

        c = calculated.value;

        v.alas = a;
        v.tinggi = b;
        v.sisiMiring = c;

        const area = calculateTriangle(typeId, "luas", v);
        const perimeter = calculateTriangle(typeId, "keliling", v);

        checkKnownValue(v, "luas", area.value);
        checkKnownValue(v, "keliling", perimeter.value);
        checkKnownValue(v, "sisiMiring", c);
    }

    // -----------------------------------------
    // SEMBARANG, LANCIP, DAN TUMPUL
    // -----------------------------------------

    else {
        let { sisiA: a, sisiB: b, sisiC: c } = v;

        // Dua sisi + keliling bisa mencari sisi ketiga.
        if (v.keliling !== undefined) {
            const knownSides = [a, b, c].filter(x => x !== undefined);

            if (knownSides.length === 2) {
                const missing = v.keliling - knownSides[0] - knownSides[1];

                if (a === undefined) a = missing;
                else if (b === undefined) b = missing;
                else c = missing;
            }
        }

        if (
            a === undefined ||
            b === undefined ||
            c === undefined
        ) {
            throw new Error(
                "Untuk jenis segitiga ini, masukkan ketiga sisi atau dua sisi beserta keliling."
            );
        }

        v.sisiA = a;
        v.sisiB = b;
        v.sisiC = c;

        const area = calculateTriangle(typeId, "luas", v);
        const perimeter = calculateTriangle(typeId, "keliling", v);

        checkKnownValue(v, "luas", area.value);
        checkKnownValue(v, "keliling", perimeter.value);
    }

    // -----------------------------------------
    // SUSUN HASIL
    // -----------------------------------------

    const results = [];

    for (const target of type.targets) {
        // Jangan tampilkan variabel yang sudah diketahui.
        if (values[target.id] !== undefined) continue;

        const result = calculateTriangle(typeId, target.id, v);

        results.push({
            id: target.id,
            label: target.label,
            value: result.value,
            unit: result.unit,
            formula: result.formula,
            steps: result.steps
        });
    }

    if (results.length === 0) {
        throw new Error(
            "Semua variabel hasil sudah diketahui. Tidak ada variabel baru untuk dihitung."
        );
    }

    return results;
}