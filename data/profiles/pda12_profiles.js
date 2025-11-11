// PDA 12 Sepaku
// Karakteristik: Muara selatan dengan area delta dan mangrove
var pda12_profiles = {
    // Cross-section profile - Delta dengan vegetasi mangrove
    crossSection: [
        { x: 20, y: 5 },    // Area mangrove kiri
        { x: 40, y: 15 },   // Akar mangrove
        { x: 70, y: 30 },   // Lereng lumpur
        { x: 120, y: 55 },  // Menuju alur
        { x: 200, y: 80 },  // Alur delta utama
        { x: 280, y: 55 },  // Naik dari alur
        { x: 330, y: 30 },  // Lereng kanan
        { x: 360, y: 15 },  // Akar mangrove
        { x: 380, y: 5 }    // Area mangrove kanan
    ],

    // Longitudinal profile - Delta dengan variasi kedalaman
    longitudinal: {
        riverBed: [
            { distance: 0, elevation: 2.0 },      // Dari area delta
            { distance: 180, elevation: 1.5 },
            { distance: 360, elevation: 1.0 },
            { distance: 540, elevation: 0.5 },
            { distance: 720, elevation: 0.0 },
            { distance: 900, elevation: -0.5 },
            { distance: 1080, elevation: -0.8 },
            { distance: 1260, elevation: -1.2 },
            { distance: 1440, elevation: -1.5 },
            { distance: 1620, elevation: -1.8 },
            { distance: 1800, elevation: -2.0 }   // Menuju laut
        ],
        waterSurface: [
            { distance: 0, elevation: 5.0 },
            { distance: 180, elevation: 4.5 },
            { distance: 360, elevation: 4.0 },
            { distance: 540, elevation: 3.5 },
            { distance: 720, elevation: 3.0 },
            { distance: 900, elevation: 2.5 },
            { distance: 1080, elevation: 2.2 },
            { distance: 1260, elevation: 1.8 },
            { distance: 1440, elevation: 1.5 },
            { distance: 1620, elevation: 1.2 },
            { distance: 1800, elevation: 1.0 }
        ]
    },

    characteristics: {
        type: "delta_mangrove",
        width_average: 110,
        depth_average: 4.8,
        slope: 0.0003,
        roughness: 0.035,
        vegetation: "mangrove_dewasa",
        description: "Area delta dengan ekosistem mangrove dan sedimentasi aktif"
    },

    // Batas kritis tinggi muka air (TMA) untuk pos ini
    criticalLevels: {
        normal: { min: 0, max: 2.8 },       // TMA normal 0-2.8m (dengan pasang surut)
        siaga: { min: 2.8, max: 4.2 },      // TMA siaga 2.8-4.2m  
        waspada: { min: 4.2, max: 5.8 },    // TMA waspada 4.2-5.8m
        awas: { min: 5.8, max: 10.0 }       // TMA awas >5.8m
    },

    // Batas kritis debit (discharge) untuk pos ini - delta mangrove
    criticalLevelsDischarge: {
        normal: { min: 0, max: 230 },       // Debit normal 0-230 m³/s
        siaga: { min: 230, max: 380 },      // Debit siaga 230-380 m³/s
        waspada: { min: 380, max: 580 },    // Debit waspada 380-580 m³/s
        awas: { min: 580, max: 900 }        // Debit awas >580 m³/s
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
            min: 2.0,
            max: 14.0,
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
                min: 1.0,
                max: 16.0,
                interval: 5.0,
                unit: "mdpl"
            }
        },
        // Untuk hidrograf (discharge)
        hydrograph: {
            discharge: {
                min: 0,
                max: 1200,
                interval: 120,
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
