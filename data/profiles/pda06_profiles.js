// PDA 6 Bukit Raya
// Karakteristik: Pos Duga Air di area Bukit Raya
var pda06_profiles = {
    // Cross-section profile - Sungai sedang dengan tebing alami
    crossSection: [
        { x: 20, y: 18 },   // Tebing kiri sedang
        { x: 70, y: 40 },   // Lereng natural
        { x: 120, y: 65 },  // Menuju dasar
        { x: 170, y: 90 },  // Dasar sungai
        { x: 230, y: 90 },  // Dasar rata
        { x: 280, y: 65 },  // Naik ke tebing
        { x: 330, y: 40 },  // Lereng kanan
        { x: 380, y: 18 }   // Tebing kanan
    ],

    // Longitudinal profile - Kemiringan transisi
    longitudinal: {
        riverBed: [
            { distance: 0, elevation: 12.8 },     // Dari area hulu
            { distance: 180, elevation: 12.2 },
            { distance: 360, elevation: 11.8 },
            { distance: 540, elevation: 11.5 },
            { distance: 720, elevation: 11.0 },
            { distance: 900, elevation: 10.8 },
            { distance: 1080, elevation: 10.5 },
            { distance: 1260, elevation: 10.2 },
            { distance: 1440, elevation: 9.8 },
            { distance: 1620, elevation: 9.5 },
            { distance: 1800, elevation: 9.2 }    // Menuju tengah
        ],
        waterSurface: [
            { distance: 0, elevation: 15.8 },
            { distance: 180, elevation: 15.2 },
            { distance: 360, elevation: 14.8 },
            { distance: 540, elevation: 14.5 },
            { distance: 720, elevation: 14.0 },
            { distance: 900, elevation: 13.8 },
            { distance: 1080, elevation: 13.5 },
            { distance: 1260, elevation: 13.2 },
            { distance: 1440, elevation: 12.8 },
            { distance: 1620, elevation: 12.5 },
            { distance: 1800, elevation: 12.2 }
        ]
    },

    characteristics: {
        type: "tengah_atas",
        width_average: 55,
        depth_average: 3.2,
        slope: 0.0028,
        roughness: 0.032,
        vegetation: "hutan_sekunder",
        description: "Area transisi dengan vegetasi hutan sekunder dan tebing alami"
    },

    // Batas kritis tinggi muka air (TMA) untuk pos ini
    criticalLevels: {
        normal: { min: 0, max: 3.5 },       // TMA normal 0-3.5m
        siaga: { min: 3.5, max: 5.2 },      // TMA siaga 3.5-5.2m  
        waspada: { min: 5.2, max: 6.8 },    // TMA waspada 5.2-6.8m
        awas: { min: 6.8, max: 12.0 }       // TMA awas >6.8m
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
            min: 6.0,
            max: 21.0,
            interval: 3.0,
            unit: "mdpl"
        },
        // Untuk penampang melintang (cross section)
        crossSection: {
            height: {
                min: -5,
                max: 10.0,
                interval: 6.0,
                unit: "m"
            },
            elevation: {
                min: 5.0,
                max: 23.0,
                interval: 6.0,
                unit: "mdpl"
            }
        },
        // Untuk hidrograf (discharge)
        hydrograph: {
            discharge: {
                min: 0,
                max: 600,
                interval: 60,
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
