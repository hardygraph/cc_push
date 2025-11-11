// PDA 14 Tengin Baru
// Karakteristik: Pertemuan delta dengan teluk, area kompleks
var pda14_profiles = {
    // Cross-section profile - Pertemuan delta yang kompleks
    crossSection: [
        { x: 20, y: 3 },    // Area tidal flat kiri
        { x: 35, y: 12 },   // Lereng tidal
        { x: 60, y: 25 },   // Area transisi
        { x: 100, y: 50 },  // Menuju alur utama
        { x: 200, y: 75 },  // Alur navigasi utama
        { x: 300, y: 50 },  // Naik dari alur
        { x: 340, y: 25 },  // Area transisi kanan
        { x: 365, y: 12 },  // Lereng tidal
        { x: 380, y: 3 }    // Area tidal flat kanan
    ],

    // Longitudinal profile - Sangat kompleks dengan variasi besar
    longitudinal: {
        riverBed: [
            { distance: 0, elevation: 1.0 },      // Dari delta
            { distance: 150, elevation: 0.5 },
            { distance: 300, elevation: 0.0 },
            { distance: 450, elevation: -0.5 },
            { distance: 600, elevation: -1.0 },
            { distance: 750, elevation: -1.5 },
            { distance: 900, elevation: -2.0 },
            { distance: 1050, elevation: -2.5 },
            { distance: 1200, elevation: -3.0 },
            { distance: 1350, elevation: -3.5 },
            { distance: 1500, elevation: -4.0 }   // Teluk dalam
        ],
        waterSurface: [
            { distance: 0, elevation: 4.0 },      // Sangat dipengaruhi pasut
            { distance: 150, elevation: 3.5 },
            { distance: 300, elevation: 3.0 },
            { distance: 450, elevation: 2.5 },
            { distance: 600, elevation: 2.0 },
            { distance: 750, elevation: 1.5 },
            { distance: 900, elevation: 1.0 },
            { distance: 1050, elevation: 0.5 },
            { distance: 1200, elevation: 0.0 },
            { distance: 1350, elevation: -0.5 },
            { distance: 1500, elevation: -1.0 }
        ]
    },

    characteristics: {
        type: "delta_junction_kompleks",
        width_average: 150,
        depth_average: 6.0,
        slope: 0.0002,
        roughness: 0.025,
        vegetation: "campuran_mangrove_rumput_laut",
        description: "Pertemuan delta dengan teluk, zona transisi air tawar-asin dengan dinamika kompleks"
    },

    // Batas kritis tinggi muka air (TMA) untuk pos ini
    criticalLevels: {
        normal: { min: 0, max: 2.2 },       // TMA normal 0-2.2m (dengan pasang surut besar)
        siaga: { min: 2.2, max: 3.5 },      // TMA siaga 2.2-3.5m  
        waspada: { min: 3.5, max: 5.0 },    // TMA waspada 3.5-5.0m
        awas: { min: 5.0, max: 10.0 }       // TMA awas >5.0m
    },

    // Batas kritis debit (discharge) untuk pos ini - delta junction kompleks
    criticalLevelsDischarge: {
        normal: { min: 0, max: 150 },       // Debit normal 0-150 m³/s (terbagi ke cabang delta)
        siaga: { min: 150, max: 250 },      // Debit siaga 150-250 m³/s
        waspada: { min: 250, max: 350 },    // Debit waspada 250-350 m³/s
        awas: { min: 350, max: 550 }        // Debit awas >350 m³/s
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
            min: 1.0,
            max: 11.0,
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
                min: 0,
                max: 13.0,
                interval: 4.0,
                unit: "mdpl"
            }
        },
        // Untuk hidrograf (discharge)
        hydrograph: {
            discharge: {
                min: 0,
                max: 1400,
                interval: 140,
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
