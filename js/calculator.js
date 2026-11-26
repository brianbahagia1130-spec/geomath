import {
    squareTargets,
    squareInputs,
    calculateSquare
} from "./formulas/persegi.js";

import {
    rectangleTargets,
    rectangleInputs,
    calculateRectangle
} from "./formulas/persegi-panjang.js";

import {
    circleTargets,
    circleInputs,
    calculateCircle
} from "./formulas/lingkaran.js";

import {
    triangleTypes,
    getTriangleType,
    calculateTriangle
} from "./formulas/segitiga.js";


// =========================================
// SHAPE DATABASE
// =========================================

export const shapes = [
    {
        id: "persegi",
        name: "Persegi",
        english: "Square",
        category: "2d",
        icon: "◻",
        description: "Empat sisi sama panjang",
        available: true,
        inputs: squareInputs,
        targets: squareTargets,
        calculate: calculateSquare
    },
    {
        id: "persegi-panjang",
        name: "Persegi Panjang",
        english: "Rectangle",
        category: "2d",
        icon: "▭",
        description: "Dua pasang sisi sama panjang",
        available: true,
        inputs: rectangleInputs,
        targets: rectangleTargets,
        calculate: calculateRectangle
    },
    {
        id: "segitiga",
        name: "Segitiga",
        english: "Triangle",
        category: "2d",
        icon: "△",
        description: "Bangun datar dengan tiga sisi",
        available: true,
        types: triangleTypes
    },
    {
        id: "lingkaran",
        name: "Lingkaran",
        english: "Circle",
        category: "2d",
        icon: "◯",
        description: "Bangun datar berbentuk bulat",
        available: true,
        inputs: circleInputs,
        targets: circleTargets,
        calculate: calculateCircle
    },
    {
        id: "kubus",
        name: "Kubus",
        english: "Cube",
        category: "3d",
        icon: "⬡",
        description: "Enam sisi berbentuk persegi",
        available: false
    },
    {
        id: "balok",
        name: "Balok",
        english: "Cuboid",
        category: "3d",
        icon: "▱",
        description: "Memiliki panjang, lebar, dan tinggi",
        available: false
    },
    {
        id: "tabung",
        name: "Tabung",
        english: "Cylinder",
        category: "3d",
        icon: "▤",
        description: "Memiliki dua lingkaran sejajar",
        available: false
    },
    {
        id: "kerucut",
        name: "Kerucut",
        english: "Cone",
        category: "3d",
        icon: "△",
        description: "Memiliki satu alas lingkaran",
        available: false
    },
    {
        id: "bola",
        name: "Bola",
        english: "Sphere",
        category: "3d",
        icon: "●",
        description: "Bangun ruang berbentuk bulat",
        available: false
    }
];


// =========================================
// INPUT LABELS
// =========================================

export const inputLabels = {
    sisi: "Panjang sisi",
    panjang: "Panjang",
    lebar: "Lebar",
    tinggi: "Tinggi",
    jariJari: "Jari-jari",
    luas: "Luas",
    keliling: "Keliling",
    diagonal: "Diagonal",
    sisiA: "Sisi A",
    sisiB: "Sisi B",
    sisiC: "Sisi C",
    sisiSama: "Panjang sisi yang sama",
    alas: "Alas",
    sisiMiring: "Sisi miring"
};




// =========================================
// GET SHAPE
// =========================================

export function getShape(shapeId) {
    return shapes.find(shape => shape.id === shapeId);
}


// =========================================
// GET INPUT REQUIREMENTS
// =========================================

export function getInputs(shapeId, targetId) {
    const shape = getShape(shapeId);

    if (!shape || !shape.available) {
        throw new Error("Bangun belum tersedia.");
    }

    const target = shape.targets.find(item => item.id === targetId);

    if (!target) {
        throw new Error("Target perhitungan tidak ditemukan.");
    }

    return target.inputs.map(inputId => {
        return shape.inputs.find(input => input.id === inputId);
    });
}


// =========================================
// FORMAT NUMBER
// =========================================

export function formatNumber(value) {
    return new Intl.NumberFormat("id-ID", {
        maximumFractionDigits: 6
    }).format(value);
}


// =========================================
// VALIDATE INPUT
// =========================================

export function validateValues(values) {
    for (const [key, value] of Object.entries(values)) {

        if (value === null || value === undefined || value === "") {
            throw new Error(`${inputLabels[key] || key} belum diisi.`);
        }

        if (!Number.isFinite(value)) {
            throw new Error(`${inputLabels[key] || key} harus berupa angka.`);
        }

        if (value <= 0) {
            throw new Error(`${inputLabels[key] || key} harus lebih besar dari nol.`);
        }
    }
}


// =========================================
// MODEL A
// =========================================

export function calculate(shapeId, targetId, values) {
    const shape = getShape(shapeId);

    if (!shape || !shape.available) {
        throw new Error("Bangun belum tersedia.");
    }

    const target = shape.targets.find(item => item.id === targetId);

    if (!target) {
        throw new Error("Target perhitungan tidak ditemukan.");
    }

    validateValues(values);

    const missing = target.inputs.filter(key => {
        return values[key] === undefined || values[key] === null;
    });

    if (missing.length > 0) {
        throw new Error("Masih ada data yang belum diisi.");
    }

    const result = shape.calculate(targetId, values);

    return {
        ...result,
        label: target.label
    };
}


// =========================================
// MODEL B - SMART CALCULATION
// =========================================

export function calculateSmart(shapeId, values) {
    const shape = getShape(shapeId);

    if (!shape || !shape.available) {
        throw new Error("Bangun belum tersedia.");
    }

    validateValues(values);

    const known = { ...values };

    const results = [];

    const resultKeys = {
    "jariJari-diameter": "jariJari",
    "jariJari-keliling": "jariJari",
    "jariJari-luas": "jariJari"
};

    // Cek apakah data yang sudah diketahui konsisten.
    for (const target of shape.targets) {

        const targetValue = known[target.id];

        if (targetValue === undefined) continue;

        const hasRequirements = target.inputs.every(key => {
            return known[key] !== undefined;
        });

        if (!hasRequirements) continue;

        const expected = shape.calculate(target.id, known);

        const tolerance = Math.max(
            1e-7,
            Math.abs(targetValue) * 1e-6
        );

        if (Math.abs(expected.value - targetValue) > tolerance) {
            throw new Error(
                `Data ${target.label.toLowerCase()} tidak konsisten dengan ukuran lainnya.`
            );
        }
    }


    // Cari semua variabel yang dapat dihitung.
    for (const target of shape.targets) {

        const resultKey = resultKeys[target.id] || target.id;

        // Tidak perlu menghitung ulang data yang sudah diketahui.
        if (known[resultKey] !== undefined) continue;

        const canCalculate = target.inputs.every(key => {
            return known[key] !== undefined;
        });

        if (!canCalculate) continue;

        try {
            const result = shape.calculate(target.id, known);
            known[resultKey] = result.value;

            results.push({
                id: resultKey,
                label: target.label,
                value: result.value,
                unit: result.unit,
                formula: result.formula,
                steps: result.steps
            });

        } catch (error) {
            // Target yang tidak valid dilewati.
        }
    }


    if (results.length === 0) {
        throw new Error(
            "Belum ada variabel yang bisa dihitung dari data tersebut. Coba masukkan kombinasi data lain."
        );
    }


    return results;
}


// =========================================
// TRIANGLE - GET TYPES
// =========================================

export function getTriangleTypes(category = "all") {
    const shape = getShape("segitiga");

    if (!shape) {
        throw new Error("Data segitiga tidak ditemukan.");
    }

    return shape.types.filter(type => {
        return category === "all" || type.category === category;
    });
}


// =========================================
// TRIANGLE - GET INPUT REQUIREMENTS
// =========================================

export function getTriangleInputs(typeId, targetId) {
    const type = getTriangleType(typeId);

    if (!type) {
        throw new Error("Jenis segitiga tidak ditemukan.");
    }

    const target = type.targets.find(item => item.id === targetId);

    if (!target) {
        throw new Error("Target perhitungan tidak ditemukan.");
    }

    return target.inputs.map(inputId => {
        return type.inputs.find(input => input.id === inputId);
    });
}


// =========================================
// TRIANGLE - MODEL A
// =========================================

export function calculateTriangleA(typeId, targetId, values) {
    const type = getTriangleType(typeId);

    if (!type) {
        throw new Error("Jenis segitiga tidak ditemukan.");
    }

    const target = type.targets.find(item => item.id === targetId);

    if (!target) {
        throw new Error("Target perhitungan tidak ditemukan.");
    }

    validateValues(values);

    const missing = target.inputs.filter(key => {
        return values[key] === undefined ||
            values[key] === null ||
            values[key] === "";
    });

    if (missing.length > 0) {
        throw new Error("Masih ada data yang belum diisi.");
    }

    const result = calculateTriangle(typeId, targetId, values);

    return {
        ...result,
        label: target.label
    };
}


// =========================================
// TRIANGLE - MODEL B
// =========================================

export function calculateTriangleSmart(typeId, values) {
    const type = getTriangleType(typeId);

    if (!type) {
        throw new Error("Jenis segitiga tidak ditemukan.");
    }

    validateValues(values);

    const results = [];

    for (const target of type.targets) {
        const canCalculate = target.inputs.every(key => {
            return values[key] !== undefined &&
                values[key] !== null &&
                values[key] !== "";
        });

        if (!canCalculate) continue;

        const result = calculateTriangle(typeId, target.id, values);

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
            "Belum ada variabel yang bisa dihitung. Periksa kembali data yang dimasukkan."
        );
    }

    return results;
}


export function searchShapes(keyword, category = "all") {
    const query = keyword
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");

    return shapes.filter(shape => {
        const matchesCategory =
            category === "all" || shape.category === category;

        const searchableText = [
            shape.name,
            shape.english,
            shape.id,
            shape.description
        ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

        const matchesSearch =
            !query || searchableText.includes(query);

        return matchesCategory && matchesSearch;
    });
}

