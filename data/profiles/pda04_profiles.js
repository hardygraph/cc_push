// PDA 4 Pemaluan
// Karakteristik: Anak sungai kecil dan dalam di area hulu utara
var pda04_profiles = {
    // Cross-section profile - Anak sungai sempit dan dalam
    crossSection: [
        { x: 20, y: 25 },   // Tebing kiri curam
        { x: 90, y: 50 },   // Lereng curam
        { x: 160, y: 80 },  // Menuju dasar dalam
        { x: 200, y: 100 }, // Dasar terdalam
        { x: 240, y: 80 },  // Naik dari dasar
        { x: 310, y: 50 },  // Lereng kanan
        { x: 380, y: 25 }   // Tebing kanan curam
    ],

    // Longitudinal profile - Anak sungai dengan kemiringan steep
    longitudinal: {
        riverBed: [
            { distance: 0, elevation: 20.5 },     // Hulu anak sungai
            { distance: 150, elevation: 19.8 },
            { distance: 300, elevation: 19.2 },
            { distance: 450, elevation: 18.8 },
            { distance: 600, elevation: 18.5 },
            { distance: 750, elevation: 18.0 },
            { distance: 900, elevation: 17.8 },
            { distance: 1050, elevation: 17.5 },
            { distance: 1200, elevation: 17.2 },
            { distance: 1350, elevation: 16.8 },
            { distance: 1500, elevation: 16.5 }   // Menuju sungai utama
        ],
        waterSurface: [
            { distance: 0, elevation: 23.5 },
            { distance: 150, elevation: 22.8 },
            { distance: 300, elevation: 22.2 },
            { distance: 450, elevation: 21.8 },
            { distance: 600, elevation: 21.5 },
            { distance: 750, elevation: 21.0 },
            { distance: 900, elevation: 20.8 },
            { distance: 1050, elevation: 20.5 },
            { distance: 1200, elevation: 20.2 },
            { distance: 1350, elevation: 19.8 },
            { distance: 1500, elevation: 19.5 }
        ]
    },

    // Batas kritis tinggi muka air (TMA) untuk pos ini
    criticalLevels: {
        normal: { min: 0, max: 4.0 },       // TMA normal 0-4.0m
        siaga: { min: 4.0, max: 5.5 },      // TMA siaga 4.0-5.5m  
        waspada: { min: 5.5, max: 7.0 },    // TMA waspada 5.5-7.0m
        awas: { min: 7.0, max: 12.0 }       // TMA awas >7.0m
    },

    // Batas kritis debit (discharge) untuk pos ini - pertemuan anak sungai
    criticalLevelsDischarge: {
        normal: { min: 0, max: 60 },        // Debit normal 0-60 m³/s
        siaga: { min: 60, max: 100 },       // Debit siaga 60-100 m³/s
        waspada: { min: 100, max: 150 },    // Debit waspada 100-150 m³/s
        awas: { min: 150, max: 250 }        // Debit awas >150 m³/s
    },

    characteristics: {
        type: "anak_sungai_hulu",
        width_average: 25,
        depth_average: 2.8,
        slope: 0.004,
        roughness: 0.040,
        vegetation: "hutan_primer",
        description: "Anak sungai kecil dan dalam di area hulu dengan hutan primer"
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
            min: 8.0,
            max: 23.0,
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
                min: 7.0,
                max: 25.0,
                interval: 6.0,
                unit: "mdpl"
            }
        },
        // Untuk hidrograf (discharge)
        hydrograph: {
            discharge: {
                min: 0,
                max: 400,
                interval: 40,
                unit: "m³/s"
            },
            tma: {
                min: 0,
                max: 10.0,
                interval: 2.0,
                unit: "m"
            }
        }
    }
};
