// PDA 2 Pemaluan
// Karakteristik: Sungai mulai melebar, ada jembatan dan pemukiman
var pda02_profiles = {
    // Cross-section profile - Sungai mulai melebar dengan bantaran
    crossSection: [
        { x: 20, y: 15 },   // Tebing kiri tinggi
        { x: 80, y: 45 },   // Lereng curam
        { x: 140, y: 75 },  // Dasar sungai mulai
        { x: 180, y: 95 },  // Dasar sungai dalam
        { x: 220, y: 95 },  // Dasar sungai rata
        { x: 260, y: 75 },  // Naik ke tebing kanan
        { x: 320, y: 45 },  // Lereng kanan
        { x: 380, y: 15 }   // Tebing kanan tinggi
    ],

    // Longitudinal profile - Kemiringan sedang dengan variasi
    longitudinal: {
        riverBed: [
            { distance: 0, elevation: 11.8 },     // Dari pos 1
            { distance: 200, elevation: 11.2 },
            { distance: 400, elevation: 10.8 },
            { distance: 600, elevation: 10.5 },
            { distance: 800, elevation: 10.0 },
            { distance: 1000, elevation: 9.8 },
            { distance: 1200, elevation: 9.5 },
            { distance: 1400, elevation: 9.2 },
            { distance: 1600, elevation: 8.8 },
            { distance: 1800, elevation: 8.5 },
            { distance: 2000, elevation: 8.2 }    // Menuju pos 3
        ],
        waterSurface: [
            { distance: 0, elevation: 14.8 },
            { distance: 200, elevation: 14.2 },
            { distance: 400, elevation: 13.8 },
            { distance: 600, elevation: 13.5 },
            { distance: 800, elevation: 13.0 },
            { distance: 1000, elevation: 12.8 },
            { distance: 1200, elevation: 12.5 },
            { distance: 1400, elevation: 12.2 },
            { distance: 1600, elevation: 11.8 },
            { distance: 1800, elevation: 11.5 },
            { distance: 2000, elevation: 11.2 }
        ]
    },

    // Batas kritis tinggi muka air (TMA) untuk pos ini
    criticalLevels: {
        normal: { min: 0, max: 5.0 },       // TMA normal 0-5.0m
        siaga: { min: 5.0, max: 7.0 },      // TMA siaga 5.0-7.0m  
        waspada: { min: 7.0, max: 9.0 },    // TMA waspada 7.0-9.0m
        awas: { min: 9.0, max: 15.0 }       // TMA awas >9.0m
    },

    // Batas kritis debit (discharge) untuk pos ini - anak sungai kecil
    criticalLevelsDischarge: {
        normal: { min: 0, max: 35 },        // Debit normal 0-35 m³/s
        siaga: { min: 35, max: 60 },        // Debit siaga 35-60 m³/s
        waspada: { min: 60, max: 90 },      // Debit waspada 60-90 m³/s
        awas: { min: 90, max: 150 }         // Debit awas >90 m³/s
    },

    characteristics: {
        type: "tengah_sedang",
        width_average: 65,
        depth_average: 3.5,
        slope: 0.002,
        roughness: 0.030,
        vegetation: "semak_bantaran",
        description: "Sungai mulai melebar dengan bantaran dan area pemukiman sekitar"
    },

    // Konfigurasi label sumbu untuk tampilan grafik
    axisLabels: {
        // Untuk grafik hidrograf (longitudinal profile)
        tma: {
            min: -5,
            max: 10.0,
            interval: 2.0,
            unit: "m"
        },
        elevation: {
            min: 10.0,
            max: 28.0,
            interval: 3.0,
            unit: "mdpl"
        },
        // Untuk penampang melintang (cross section)
        crossSection: {
            height: {
                min: 0,
                max: 10.0,
                interval: 1.0,
                unit: "m"
            },
            elevation: {
                min: 9.0,
                max: 30.0,
                interval: 7.0,
                unit: "mdpl"
            }
        },
        // Untuk hidrograf (discharge)
        hydrograph: {
            discharge: {
                min: 0,
                max: 200,
                interval: 20,
                unit: "m³/s"
            },
            tma: {
                min: 0,
                max: 12.0,
                interval: 2.0,
                unit: "m"
            }
        }
    }
};
