// PDA 9 Argo Mulyo
// Karakteristik: Anak sungai dengan pengaruh aktivitas manusia
var pda09_profiles = {
    // Cross-section profile - Anak sungai termodifikasi
    crossSection: [
        { x: 20, y: 12 },   // Bantaran rendah
        { x: 65, y: 30 },   // Lereng buatan
        { x: 115, y: 55 },  // Dinding penahan rendah
        { x: 165, y: 80 },  // Menuju dasar
        { x: 200, y: 88 },  // Dasar yang diperdalam
        { x: 235, y: 80 },  // Naik dari dasar
        { x: 285, y: 55 },  // Dinding kanan
        { x: 335, y: 30 },  // Lereng buatan
        { x: 380, y: 12 }   // Bantaran kanan
    ],

    // Longitudinal profile - Dipengaruhi drainase perkotaan
    longitudinal: {
        riverBed: [
            { distance: 0, elevation: 6.2 },      // Dari area perkotaan
            { distance: 150, elevation: 5.5 },
            { distance: 300, elevation: 4.8 },
            { distance: 450, elevation: 4.2 },
            { distance: 600, elevation: 3.8 },
            { distance: 750, elevation: 3.5 },
            { distance: 900, elevation: 3.0 },
            { distance: 1050, elevation: 2.8 },
            { distance: 1200, elevation: 2.5 },
            { distance: 1350, elevation: 2.2 },
            { distance: 1500, elevation: 2.0 }    // Menuju sungai utama
        ],
        waterSurface: [
            { distance: 0, elevation: 9.2 },
            { distance: 150, elevation: 8.5 },
            { distance: 300, elevation: 7.8 },
            { distance: 450, elevation: 7.2 },
            { distance: 600, elevation: 6.8 },
            { distance: 750, elevation: 6.5 },
            { distance: 900, elevation: 6.0 },
            { distance: 1050, elevation: 5.8 },
            { distance: 1200, elevation: 5.5 },
            { distance: 1350, elevation: 5.2 },
            { distance: 1500, elevation: 5.0 }
        ]
    },

    characteristics: {
        type: "anak_sungai_urban",
        width_average: 35,
        depth_average: 3.0,
        slope: 0.003,
        roughness: 0.030,
        vegetation: "vegetasi_campuran",
        description: "Anak sungai dengan pengaruh drainase perkotaan dan modifikasi"
    },

    // Batas kritis tinggi muka air (TMA) untuk pos ini
    criticalLevels: {
        normal: { min: 0, max: 4.5 },       // TMA normal 0-4.5m
        siaga: { min: 4.5, max: 6.2 },      // TMA siaga 4.5-6.2m  
        waspada: { min: 6.2, max: 8.0 },    // TMA waspada 6.2-8.0m
        awas: { min: 8.0, max: 15.0 }       // TMA awas >8.0m
    },

    // Batas kritis debit (discharge) untuk pos ini - anak sungai urban
    criticalLevelsDischarge: {
        normal: { min: 0, max: 60 },        // Debit normal 0-60 m³/s
        siaga: { min: 60, max: 100 },       // Debit siaga 60-100 m³/s
        waspada: { min: 100, max: 150 },    // Debit waspada 100-150 m³/s
        awas: { min: 150, max: 250 }        // Debit awas >150 m³/s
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
            min: 4.0,
            max: 22.0,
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
                min: 3.0,
                max: 24.0,
                interval: 7.0,
                unit: "mdpl"
            }
        },
        // Untuk hidrograf (discharge)
        hydrograph: {
            discharge: {
                min: 0,
                max: 900,
                interval: 90,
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
