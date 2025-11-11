// PDA 7 Sukaraja
// Karakteristik: Sungai melebar menuju hilir dengan pemukiman padat
var pda07_profiles = {
    // Cross-section profile - Sungai lebar dengan perkuatan tebing
    crossSection: [
        { x: 20, y: 15 },   // Bantaran dengan perkuatan
        { x: 55, y: 30 },   // Lereng diperkuat
        { x: 95, y: 50 },   // Dinding beton
        { x: 145, y: 80 },  // Menuju dasar
        { x: 200, y: 92 },  // Dasar terkeruk
        { x: 255, y: 80 },  // Naik dari dasar
        { x: 305, y: 50 },  // Dinding kanan
        { x: 345, y: 30 },  // Lereng diperkuat
        { x: 380, y: 15 }   // Bantaran kanan
    ],

    // Longitudinal profile - Kemiringan sedang menuju hilir
    longitudinal: {
        riverBed: [
            { distance: 0, elevation: 9.2 },      // Dari tengah atas
            { distance: 200, elevation: 8.5 },
            { distance: 400, elevation: 7.8 },
            { distance: 600, elevation: 7.2 },
            { distance: 800, elevation: 6.8 },
            { distance: 1000, elevation: 6.2 },
            { distance: 1200, elevation: 5.8 },
            { distance: 1400, elevation: 5.5 },
            { distance: 1600, elevation: 5.0 },
            { distance: 1800, elevation: 4.8 },
            { distance: 2000, elevation: 4.5 }    // Menuju hilir
        ],
        waterSurface: [
            { distance: 0, elevation: 12.2 },
            { distance: 200, elevation: 11.5 },
            { distance: 400, elevation: 10.8 },
            { distance: 600, elevation: 10.2 },
            { distance: 800, elevation: 9.8 },
            { distance: 1000, elevation: 9.2 },
            { distance: 1200, elevation: 8.8 },
            { distance: 1400, elevation: 8.5 },
            { distance: 1600, elevation: 8.0 },
            { distance: 1800, elevation: 7.8 },
            { distance: 2000, elevation: 7.5 }
        ]
    },

    characteristics: {
        type: "tengah_bawah_perkotaan",
        width_average: 75,
        depth_average: 3.8,
        slope: 0.0022,
        roughness: 0.028,
        vegetation: "rumput_perkotaan",
        description: "Sungai dengan perkuatan tebing dan drainase perkotaan"
    },

    // Batas kritis tinggi muka air (TMA) untuk pos ini
    criticalLevels: {
        normal: { min: 0, max: 3.0 },       // TMA normal 0-3.0m
        siaga: { min: 3.0, max: 4.8 },      // TMA siaga 3.0-4.8m  
        waspada: { min: 4.8, max: 6.5 },    // TMA waspada 4.8-6.5m
        awas: { min: 6.5, max: 12.0 }       // TMA awas >6.5m
    },

    // Batas kritis debit (discharge) untuk pos ini - sungai tengah bawah perkotaan
    criticalLevelsDischarge: {
        normal: { min: 0, max: 150 },       // Debit normal 0-150 m³/s
        siaga: { min: 150, max: 250 },      // Debit siaga 150-250 m³/s
        waspada: { min: 250, max: 380 },    // Debit waspada 250-380 m³/s
        awas: { min: 380, max: 600 }        // Debit awas >380 m³/s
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
            min: 5.0,
            max: 20.0,
            interval: 3.0,
            unit: "mdpl"
        },
        // Untuk penampang melintang (cross section)
        crossSection: {
            height: {
                min: -5,
                max: 10.0,
                interval: 7.0,
                unit: "m"
            },
            elevation: {
                min: 4.0,
                max: 22.0,
                interval: 6.0,
                unit: "mdpl"
            }
        },
        // Untuk hidrograf (discharge)
        hydrograph: {
            discharge: {
                min: 0,
                max: 700,
                interval: 70,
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
