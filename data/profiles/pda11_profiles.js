// PDA 11 Sukaraja
// Karakteristik: Muara utara dengan pengaruh pasang surut yang kuat
var pda11_profiles = {
    // Cross-section profile - Muara lebar dengan endapan lumpur
    crossSection: [
        { x: 20, y: 8 },    // Bantaran lumpur kiri
        { x: 45, y: 18 },   // Lereng sangat landai
        { x: 80, y: 35 },   // Tebing rendah
        { x: 130, y: 60 },  // Menuju alur dalam
        { x: 200, y: 85 },  // Alur navigasi terdalam
        { x: 270, y: 60 },  // Naik dari alur
        { x: 320, y: 35 },  // Tebing kanan rendah
        { x: 355, y: 18 },  // Lereng landai
        { x: 380, y: 8 }    // Bantaran lumpur kanan
    ],

    // Longitudinal profile - Sangat landai dengan pengaruh pasut
    longitudinal: {
        riverBed: [
            { distance: 0, elevation: 2.5 },      // Dari hilir
            { distance: 200, elevation: 2.0 },
            { distance: 400, elevation: 1.5 },
            { distance: 600, elevation: 1.2 },
            { distance: 800, elevation: 0.8 },
            { distance: 1000, elevation: 0.5 },
            { distance: 1200, elevation: 0.2 },
            { distance: 1400, elevation: -0.2 },  // Di bawah muka air laut
            { distance: 1600, elevation: -0.5 },
            { distance: 1800, elevation: -0.8 },
            { distance: 2000, elevation: -1.0 }   // Menuju teluk
        ],
        waterSurface: [
            { distance: 0, elevation: 5.5 },      // Dipengaruhi pasut
            { distance: 200, elevation: 5.0 },
            { distance: 400, elevation: 4.5 },
            { distance: 600, elevation: 4.2 },
            { distance: 800, elevation: 3.8 },
            { distance: 1000, elevation: 3.5 },
            { distance: 1200, elevation: 3.2 },
            { distance: 1400, elevation: 2.8 },
            { distance: 1600, elevation: 2.5 },
            { distance: 1800, elevation: 2.2 },
            { distance: 2000, elevation: 2.0 }
        ]
    },

    characteristics: {
        type: "muara_pasut",
        width_average: 120,
        depth_average: 5.5,
        slope: 0.0005,
        roughness: 0.022,
        vegetation: "mangrove_muda",
        description: "Muara utara dengan pengaruh pasang surut kuat dan sedimentasi lumpur"
    },

    // Batas kritis tinggi muka air (TMA) untuk pos ini
    criticalLevels: {
        normal: { min: 0, max: 3.5 },       // TMA normal 0-3.5m (termasuk pasang surut)
        siaga: { min: 3.5, max: 5.0 },      // TMA siaga 3.5-5.0m  
        waspada: { min: 5.0, max: 6.8 },    // TMA waspada 5.0-6.8m
        awas: { min: 6.8, max: 12.0 }       // TMA awas >6.8m
    },

    // Batas kritis debit (discharge) untuk pos ini - muara pasut
    criticalLevelsDischarge: {
        normal: { min: 0, max: 250 },       // Debit normal 0-250 m³/s
        siaga: { min: 250, max: 400 },      // Debit siaga 250-400 m³/s
        waspada: { min: 400, max: 600 },    // Debit waspada 400-600 m³/s
        awas: { min: 600, max: 950 }        // Debit awas >600 m³/s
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
            min: 2.5,
            max: 17.0,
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
                min: 2.0,
                max: 16.0,
                interval: 7.0,
                unit: "mdpl"
            }
        },
        // Untuk hidrograf (discharge)
        hydrograph: {
            discharge: {
                min: 0,
                max: 1100,
                interval: 110,
                unit: "m³/s"
            },
            tma: {
                min: 0,
                max: 9.0,
                interval: 2.0,
                unit: "m"
            }
        }
    }
};
