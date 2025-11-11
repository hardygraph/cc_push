// PDA 3 Pemaluan
// Karakteristik: Sungai lebar mendekati muara, pengaruh pasang surut
var pda03_profiles = {
    // Cross-section profile - Sungai lebar dengan bantaran luas
    crossSection: [
        { x: 20, y: 10 },   // Bantaran luas kiri
        { x: 50, y: 25 },   // Lereng sangat landai
        { x: 90, y: 45 },   // Tebing rendah
        { x: 140, y: 70 },  // Menuju dasar
        { x: 200, y: 90 },  // Dasar sungai
        { x: 260, y: 70 },  // Naik dari dasar
        { x: 310, y: 45 },  // Tebing kanan rendah
        { x: 350, y: 25 },  // Lereng landai
        { x: 380, y: 10 }   // Bantaran kanan luas
    ],

    // Longitudinal profile - Kemiringan landai mendekati muara
    longitudinal: {
        riverBed: [
            { distance: 0, elevation: 8.2 },      // Dari pos 2
            { distance: 200, elevation: 7.5 },
            { distance: 400, elevation: 6.8 },
            { distance: 600, elevation: 6.2 },
            { distance: 800, elevation: 5.5 },
            { distance: 1000, elevation: 4.8 },
            { distance: 1200, elevation: 4.2 },
            { distance: 1400, elevation: 3.8 },
            { distance: 1600, elevation: 3.2 },
            { distance: 1800, elevation: 2.8 },
            { distance: 2000, elevation: 2.5 }    // Mendekati muara
        ],
        waterSurface: [
            { distance: 0, elevation: 11.2 },
            { distance: 200, elevation: 10.5 },
            { distance: 400, elevation: 9.8 },
            { distance: 600, elevation: 9.2 },
            { distance: 800, elevation: 8.5 },
            { distance: 1000, elevation: 7.8 },
            { distance: 1200, elevation: 7.2 },
            { distance: 1400, elevation: 6.8 },
            { distance: 1600, elevation: 6.2 },
            { distance: 1800, elevation: 5.8 },
            { distance: 2000, elevation: 5.5 }
        ]
    },

    // Batas kritis tinggi muka air (TMA) untuk pos ini
    criticalLevels: {
        normal: { min: 0, max: 6.0 },       // TMA normal 0-6.0m
        siaga: { min: 6.0, max: 8.0 },      // TMA siaga 6.0-8.0m  
        waspada: { min: 8.0, max: 10.5 },   // TMA waspada 8.0-10.5m
        awas: { min: 10.5, max: 15.0 }      // TMA awas >10.5m
    },

    // Batas kritis debit (discharge) untuk pos ini
    criticalLevelsDischarge: {
        normal: { min: 0, max: 40 },        // Debit normal 0-40 m³/s
        siaga: { min: 40, max: 70 },        // Debit siaga 40-70 m³/s
        waspada: { min: 70, max: 110 },     // Debit waspada 70-110 m³/s
        awas: { min: 110, max: 180 }        // Debit awas >110 m³/s
    },

    characteristics: {
        type: "hilir_lebar",
        width_average: 85,
        depth_average: 4.2,
        slope: 0.0015,
        roughness: 0.025,
        vegetation: "rumput_bantaran",
        description: "Sungai lebar mendekati muara dengan bantaran luas dan pengaruh pasang surut"
    },

    // Konfigurasi label sumbu untuk tampilan grafik
    axisLabels: {
        // Untuk grafik hidrograf (longitudinal profile)
        tma: {
            min: 0,
            max: 12.0,
            interval: 2.0,
            unit: "m"
        },
        elevation: {
            min: 9.0,
            max: 27.0,
            interval: 3.0,
            unit: "mdpl"
        },
        // Untuk penampang melintang (cross section)
        crossSection: {
            height: {
                min: -5,
                max: 10.0,
                interval: 2.0,
                unit: "m"
            },
            elevation: {
                min: 8.0,
                max: 29.0,
                interval: 7.0,
                unit: "mdpl"
            }
        },
        // Untuk hidrograf (discharge)
        hydrograph: {
            discharge: {
                min: 0,
                max: 300,
                interval: 30,
                unit: "m³/s"
            },
            tma: {
                min: 0,
                max: 15.0,
                interval: 3.0,
                unit: "m"
            }
        }
    }
};
