// PDA 8 Sepaku
// Karakteristik: Anak sungai dari hutan lindung dengan air jernih
var pda08_profiles = {
    // Cross-section profile - Anak sungai alami dengan batuan
    crossSection: [
        { x: 20, y: 28 },   // Tebing batu kiri
        { x: 85, y: 55 },   // Lereng berbatu
        { x: 150, y: 85 },  // Menuju dasar berbatu
        { x: 200, y: 100 }, // Dasar dengan batuan
        { x: 250, y: 85 },  // Naik dari dasar
        { x: 315, y: 55 },  // Lereng kanan
        { x: 380, y: 28 }   // Tebing batu kanan
    ],

    // Longitudinal profile - Anak sungai dengan terjunan kecil
    longitudinal: {
        riverBed: [
            { distance: 0, elevation: 18.8 },     // Dari hutan lindung
            { distance: 120, elevation: 18.2 },
            { distance: 240, elevation: 17.8 },
            { distance: 360, elevation: 17.5 },
            { distance: 480, elevation: 17.0 },   // Terjunan kecil
            { distance: 600, elevation: 16.2 },
            { distance: 720, elevation: 15.8 },
            { distance: 840, elevation: 15.5 },
            { distance: 960, elevation: 15.2 },
            { distance: 1080, elevation: 14.8 },
            { distance: 1200, elevation: 14.5 }   // Menuju sungai utama
        ],
        waterSurface: [
            { distance: 0, elevation: 21.8 },
            { distance: 120, elevation: 21.2 },
            { distance: 240, elevation: 20.8 },
            { distance: 360, elevation: 20.5 },
            { distance: 480, elevation: 20.0 },
            { distance: 600, elevation: 19.2 },
            { distance: 720, elevation: 18.8 },
            { distance: 840, elevation: 18.5 },
            { distance: 960, elevation: 18.2 },
            { distance: 1080, elevation: 17.8 },
            { distance: 1200, elevation: 17.5 }
        ]
    },

    characteristics: {
        type: "anak_sungai_hutan",
        width_average: 30,
        depth_average: 2.5,
        slope: 0.0038,
        roughness: 0.045,
        vegetation: "hutan_lindung",
        description: "Anak sungai alami dari hutan lindung dengan dasar berbatu"
    },

    // Batas kritis tinggi muka air (TMA) untuk pos ini
    criticalLevels: {
        normal: { min: 0, max: 2.5 },       // TMA normal 0-2.5m
        siaga: { min: 2.5, max: 3.8 },      // TMA siaga 2.5-3.8m  
        waspada: { min: 3.8, max: 5.0 },    // TMA waspada 3.8-5.0m
        awas: { min: 5.0, max: 10.0 }       // TMA awas >5.0m
    },

    // Batas kritis debit (discharge) untuk pos ini - anak sungai hutan
    criticalLevelsDischarge: {
        normal: { min: 0, max: 40 },        // Debit normal 0-40 m³/s
        siaga: { min: 40, max: 70 },        // Debit siaga 40-70 m³/s
        waspada: { min: 70, max: 100 },     // Debit waspada 70-100 m³/s
        awas: { min: 100, max: 150 }        // Debit awas >100 m³/s
    },

    // Konfigurasi label sumbu untuk tampilan grafik
    axisLabels: {
        // Untuk grafik hidrograf (longitudinal profile)
        tma: {
            min: 0,
            max: 8.0,
            interval: 2.0,
            unit: "m"
        },
        elevation: {
            min: 5.0,
            max: 18.0,
            interval: 2.0,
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
                min: 4.0,
                max: 20.0,
                interval: 4.0,
                unit: "mdpl"
            }
        },
        // Untuk hidrograf (discharge)
        hydrograph: {
            discharge: {
                min: 0,
                max: 800,
                interval: 80,
                unit: "m³/s"
            },
            tma: {
                min: 0,
                max: 8.0,
                interval: 2.0,
                unit: "m"
            }
        }
    }
};
