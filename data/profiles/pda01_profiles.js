// PDA 1 Pemaluan
// Karakteristik: Pos Duga Air di area Pemaluan
var pda01_profiles = {
    // Cross-section profile - Sungai sempit dengan tebing tinggi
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

    // Longitudinal profile - Profil memanjang dengan kemiringan steep di hulu
    longitudinal: {
        // Elevasi dasar sungai sepanjang 2km
        riverBed: [
            { distance: 0, elevation: 15.5 },     // Paling hulu (mdpl)
            { distance: 200, elevation: 14.8 },
            { distance: 400, elevation: 14.2 },
            { distance: 600, elevation: 13.8 },
            { distance: 800, elevation: 13.5 },
            { distance: 1000, elevation: 13.0 },
            { distance: 1200, elevation: 12.8 },
            { distance: 1400, elevation: 12.5 },
            { distance: 1600, elevation: 12.3 },
            { distance: 1800, elevation: 12.0 },
            { distance: 2000, elevation: 11.8 }   // Menuju pos 2
        ],
        // Elevasi muka air normal
        waterSurface: [
            { distance: 0, elevation: 18.5 },
            { distance: 200, elevation: 17.8 },
            { distance: 400, elevation: 17.2 },
            { distance: 600, elevation: 16.8 },
            { distance: 800, elevation: 16.5 },
            { distance: 1000, elevation: 16.0 },
            { distance: 1200, elevation: 15.8 },
            { distance: 1400, elevation: 15.5 },
            { distance: 1600, elevation: 15.3 },
            { distance: 1800, elevation: 15.0 },
            { distance: 2000, elevation: 14.8 }
        ]
    },

    // Batas kritis tinggi muka air (TMA) untuk pos ini
    criticalLevels: {
        normal: { min: 0, max: 4.5 },       // TMA normal 0-4.5m
        siaga: { min: 4.5, max: 6.0 },      // TMA siaga 4.5-6.0m  
        waspada: { min: 6.0, max: 7.5 },    // TMA waspada 6.0-7.5m
        awas: { min: 7.5, max: 15.0 }       // TMA awas >7.5m
    },

    // Batas kritis debit (discharge) untuk pos ini - sungai hulu sempit
    criticalLevelsDischarge: {
        normal: { min: 0, max: 50 },        // Debit normal 0-50 m³/s
        siaga: { min: 50, max: 80 },        // Debit siaga 50-80 m³/s
        waspada: { min: 80, max: 120 },     // Debit waspada 80-120 m³/s
        awas: { min: 120, max: 200 }        // Debit awas >120 m³/s
    },

    // Karakteristik khusus pos ini
    characteristics: {
        type: "hulu_sempit",
        width_average: 45,      // meter
        depth_average: 3.0,     // meter
        slope: 0.0035,          // 3.5 per mil
        roughness: 0.035,       // Manning's n
        vegetation: "hutan_lebat",
        description: "Sungai sempit dan dalam di area hulu dengan tebing tinggi dan hutan lebat"
    },

    // Konfigurasi label sumbu untuk tampilan grafik
    axisLabels: {
        // Untuk grafik hidrograf (longitudinal profile)
        tma: {
            min: 0,
            max: 10.0,
            interval: 2.0,
            unit: "m"
        },
        elevation: {
            min: 11.0,
            max: 26.0,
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
                min: 12.0,
                max: 27.0,
                interval: 5.0,
                unit: "mdpl"
            }
        },
        // Untuk hidrograf (discharge)
        hydrograph: {
            discharge: {
                min: 0,
                max: 100,
                interval: 10,
                unit: "m³/s"
            },
            tma: {
                min: 0,
                max: 10.0,
                interval: 1.0,
                unit: "m"
            }
        }
    }
};
