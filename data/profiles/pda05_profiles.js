// PDA 5 Bumi Harapan
// Karakteristik: Anak sungai besar di barat dengan pemukiman
var pda05_profiles = {
    // Cross-section profile - Anak sungai lebar dengan modifikasi manusia
    crossSection: [
        { x: 20, y: 15 },   // Bantaran termodifikasi
        { x: 70, y: 30 },   // Lereng buatan
        { x: 120, y: 60 },  // Dinding penahan
        { x: 170, y: 85 },  // Menuju dasar
        { x: 200, y: 95 },  // Dasar terkeruk
        { x: 230, y: 85 },  // Naik dari dasar
        { x: 280, y: 60 },  // Dinding kanan
        { x: 330, y: 30 },  // Lereng buatan
        { x: 380, y: 15 }   // Bantaran kanan
    ],

    // Longitudinal profile - Dipengaruhi aktivitas manusia
    longitudinal: {
        riverBed: [
            { distance: 0, elevation: 8.5 },      // Hulu anak sungai
            { distance: 200, elevation: 7.8 },
            { distance: 400, elevation: 7.2 },
            { distance: 600, elevation: 6.8 },
            { distance: 800, elevation: 6.2 },
            { distance: 1000, elevation: 5.8 },
            { distance: 1200, elevation: 5.5 },
            { distance: 1400, elevation: 5.0 },
            { distance: 1600, elevation: 4.8 },
            { distance: 1800, elevation: 4.5 },
            { distance: 2000, elevation: 4.2 }    // Menuju sungai utama
        ],
        waterSurface: [
            { distance: 0, elevation: 11.5 },
            { distance: 200, elevation: 10.8 },
            { distance: 400, elevation: 10.2 },
            { distance: 600, elevation: 9.8 },
            { distance: 800, elevation: 9.2 },
            { distance: 1000, elevation: 8.8 },
            { distance: 1200, elevation: 8.5 },
            { distance: 1400, elevation: 8.0 },
            { distance: 1600, elevation: 7.8 },
            { distance: 1800, elevation: 7.5 },
            { distance: 2000, elevation: 7.2 }
        ]
    },

    // Batas kritis tinggi muka air (TMA) untuk pos ini
    criticalLevels: {
        normal: { min: 0, max: 4.8 },       // TMA normal 0-4.8m
        siaga: { min: 4.8, max: 6.5 },      // TMA siaga 4.8-6.5m  
        waspada: { min: 6.5, max: 8.5 },    // TMA waspada 6.5-8.5m
        awas: { min: 8.5, max: 15.0 }       // TMA awas >8.5m
    },

    // Batas kritis debit (discharge) untuk pos ini - anak sungai besar
    criticalLevelsDischarge: {
        normal: { min: 0, max: 80 },        // Debit normal 0-80 m³/s
        siaga: { min: 80, max: 130 },       // Debit siaga 80-130 m³/s
        waspada: { min: 130, max: 200 },    // Debit waspada 130-200 m³/s
        awas: { min: 200, max: 350 }        // Debit awas >200 m³/s
    },

    characteristics: {
        type: "anak_sungai_perkotaan",
        width_average: 40,
        depth_average: 3.8,
        slope: 0.0025,
        roughness: 0.025,
        vegetation: "rumput_buatan",
        description: "Anak sungai besar dengan modifikasi untuk pengendalian banjir"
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
            min: 7.0,
            max: 25.0,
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
                min: 6.0,
                max: 27.0,
                interval: 7.0,
                unit: "mdpl"
            }
        },
        // Untuk hidrograf (discharge)
        hydrograph: {
            discharge: {
                min: 0,
                max: 500,
                interval: 50,
                unit: "m³/s"
            },
            tma: {
                min: 0,
                max: 50.0,
                interval: 5.0,
                unit: "m"
            }
        }
    }
};
