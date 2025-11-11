// PDA 13 Sepaku
// Karakteristik: Anak sungai kecil dengan karakteristik alami
var pda13_profiles = {
    // Cross-section profile - Sungai kecil alami dengan meander
    crossSection: [
        { x: 20, y: 32 },   // Tebing kiri tinggi
        { x: 95, y: 60 },   // Lereng natural
        { x: 170, y: 90 },  // Menuju dasar kecil
        { x: 200, y: 102 }, // Dasar sempit
        { x: 230, y: 90 },  // Naik dari dasar
        { x: 305, y: 60 },  // Lereng kanan
        { x: 380, y: 32 }   // Tebing kanan
    ],

    // Longitudinal profile - Sungai kecil dengan meander natural
    longitudinal: {
        riverBed: [
            { distance: 0, elevation: 19.0 },     // Hulu anak sungai kecil
            { distance: 100, elevation: 18.5 },
            { distance: 200, elevation: 18.2 },
            { distance: 300, elevation: 17.8 },
            { distance: 400, elevation: 17.5 },
            { distance: 500, elevation: 17.0 },
            { distance: 600, elevation: 16.8 },
            { distance: 700, elevation: 16.5 },
            { distance: 800, elevation: 16.2 },
            { distance: 900, elevation: 15.8 },
            { distance: 1000, elevation: 15.5 }   // Menuju sungai utama
        ],
        waterSurface: [
            { distance: 0, elevation: 22.0 },
            { distance: 100, elevation: 21.5 },
            { distance: 200, elevation: 21.2 },
            { distance: 300, elevation: 20.8 },
            { distance: 400, elevation: 20.5 },
            { distance: 500, elevation: 20.0 },
            { distance: 600, elevation: 19.8 },
            { distance: 700, elevation: 19.5 },
            { distance: 800, elevation: 19.2 },
            { distance: 900, elevation: 18.8 },
            { distance: 1000, elevation: 18.5 }
        ]
    },

    characteristics: {
        type: "anak_sungai_kecil",
        width_average: 20,
        depth_average: 2.0,
        slope: 0.0035,
        roughness: 0.040,
        vegetation: "semak_alami",
        description: "Anak sungai kecil dengan karakteristik alami dan meander"
    },

    // Batas kritis tinggi muka air (TMA) untuk pos ini
    criticalLevels: {
        normal: { min: 0, max: 1.8 },       // TMA normal 0-1.8m
        siaga: { min: 1.8, max: 2.8 },      // TMA siaga 1.8-2.8m  
        waspada: { min: 2.8, max: 4.0 },    // TMA waspada 2.8-4.0m
        awas: { min: 4.0, max: 8.0 }        // TMA awas >4.0m
    },

    // Batas kritis debit (discharge) untuk pos ini - anak sungai kecil
    criticalLevelsDischarge: {
        normal: { min: 0, max: 280 },       // Debit normal 0-280 m³/s
        siaga: { min: 280, max: 450 },      // Debit siaga 280-450 m³/s
        waspada: { min: 450, max: 650 },    // Debit waspada 450-650 m³/s
        awas: { min: 650, max: 1000 }       // Debit awas >650 m³/s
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
            min: 1.5,
            max: 13.0,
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
                min: 0.5,
                max: 15.0,
                interval: 4.0,
                unit: "mdpl"
            }
        },
        // Untuk hidrograf (discharge)
        hydrograph: {
            discharge: {
                min: 0,
                max: 1300,
                interval: 130,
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
