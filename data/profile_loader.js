// Profile Loader untuk semua 13 pos monitoring PDA
// File ini akan memuat profil penampang melintang dan memanjang untuk setiap pos

const ProfileLoader = {
    profiles: {},
    loaded: false,

    // Daftar semua file profil (13 PDA) dengan mapping station ID
    profileFiles: [
        { file: 'pda01_profiles.js', stationId: 0, pdaNum: 1 },   // PDA 1 Pemaluan
        { file: 'pda02_profiles.js', stationId: 1, pdaNum: 2 },   // PDA 2 Pemaluan
        { file: 'pda03_profiles.js', stationId: 2, pdaNum: 3 },   // PDA 3 Pemaluan
        { file: 'pda04_profiles.js', stationId: 3, pdaNum: 4 },   // PDA 4 Pemaluan
        { file: 'pda05_profiles.js', stationId: 4, pdaNum: 5 },   // PDA 5 Bumi Harapan
        { file: 'pda06_profiles.js', stationId: 5, pdaNum: 6 },   // PDA 6 Bukit Raya
        { file: 'pda07_profiles.js', stationId: 6, pdaNum: 7 },   // PDA 7 Sukaraja
        { file: 'pda08_profiles.js', stationId: 7, pdaNum: 8 },   // PDA 8 Sepaku
        { file: 'pda09_profiles.js', stationId: 8, pdaNum: 9 },   // PDA 9 Argo Mulyo
        { file: 'pda11_profiles.js', stationId: 9, pdaNum: 11 },  // PDA 11 Sukaraja (no PDA 10!)
        { file: 'pda12_profiles.js', stationId: 10, pdaNum: 12 }, // PDA 12 Sepaku
        { file: 'pda13_profiles.js', stationId: 11, pdaNum: 13 }, // PDA 13 Sepaku
        { file: 'pda14_profiles.js', stationId: 12, pdaNum: 14 }  // PDA 14 Tengin Baru
    ],

    // Fungsi untuk memuat semua profil
    async loadAllProfiles() {
        console.log('%c🔄 ProfileLoader: Starting to load profiles...', 'color: blue; font-weight: bold');
        console.log(`   Files to load: ${this.profileFiles.length}`);

        // Clear existing profiles to prevent stale data
        this.profiles = {};
        console.log('   Cleared existing profiles array');

        // Load semua file profil secara bersamaan
        const loadPromises = this.profileFiles.map((fileInfo) => {
            return new Promise((resolve) => {
                const script = document.createElement('script');
                script.src = `data/profiles/${fileInfo.file}`;
                script.onload = () => {
                    // Simpan profil ke dalam array berdasarkan station ID
                    const profileVarName = `pda${fileInfo.pdaNum.toString().padStart(2, '0')}_profiles`;

                    // Akses variabel global yang dibuat oleh script
                    if (window[profileVarName]) {
                        this.profiles[fileInfo.stationId] = window[profileVarName];
                        console.log(`✅ Loaded profile for PDA ${fileInfo.pdaNum} (Station ID ${fileInfo.stationId})`);
                        console.log(`   Variable: ${profileVarName}`);
                        console.log(`   axisLabels exists:`, !!window[profileVarName].axisLabels);
                        if (window[profileVarName].axisLabels && window[profileVarName].axisLabels.crossSection) {
                            console.log(`   crossSection.height.max: ${window[profileVarName].axisLabels.crossSection.height.max}`);
                        } else {
                            console.warn(`   ⚠️ axisLabels.crossSection MISSING!`);
                        }
                        resolve();
                    } else {
                        console.error(`❌ Profile ${profileVarName} not found in window object`);
                        // Fallback ke profil default jika variabel tidak ada
                        this.profiles[fileInfo.stationId] = this.getDefaultProfile(fileInfo.stationId);
                        resolve();
                    }
                };
                script.onerror = () => {
                    console.error(`❌ Failed to load profile file: ${fileInfo.file}`);
                    // Fallback ke profil default jika gagal load file
                    this.profiles[fileInfo.stationId] = this.getDefaultProfile(fileInfo.stationId);
                    resolve();
                };
                document.head.appendChild(script);
            });
        });

        await Promise.all(loadPromises);
        this.loaded = true;
        console.log('%c✅ All profiles loaded successfully', 'color: green; font-weight: bold; font-size: 14px');
        console.log(`   Total profiles loaded: ${Object.keys(this.profiles).length}`);

        // Debug: check first profile
        if (this.profiles[0]) {
            console.log('%c📊 Sample check - PDA 1 axis labels:', 'color: purple; font-weight: bold');
            console.log('   crossSection.height:', this.profiles[0].axisLabels?.crossSection?.height);
            console.log('   crossSection.elevation:', this.profiles[0].axisLabels?.crossSection?.elevation);
        }

        console.log('   Dispatching "profilesLoaded" event...');

        // Trigger event bahwa profil sudah loaded
        document.dispatchEvent(new CustomEvent('profilesLoaded'));
        console.log('   Event dispatched!');
    },

    // Fungsi untuk mendapatkan profil berdasarkan station ID
    getProfile(stationId) {
        if (!this.loaded) {
            console.warn('Profiles not loaded yet, using default');
            return this.getDefaultProfile(stationId);
        }

        const profile = this.profiles[stationId];
        if (profile) {
            console.log(`ProfileLoader.getProfile(${stationId}): Found profile with criticalLevels:`, profile.criticalLevels);
            return profile;
        } else {
            console.warn(`ProfileLoader.getProfile(${stationId}): Profile not found, using default`);
            return this.getDefaultProfile(stationId);
        }
    },

    // Profil default sebagai fallback
    getDefaultProfile(stationId) {
        return {
            crossSection: [
                { x: 20, y: 15 }, { x: 50, y: 35 }, { x: 80, y: 60 }, { x: 120, y: 85 },
                { x: 160, y: 100 }, { x: 240, y: 100 }, { x: 280, y: 85 }, { x: 320, y: 60 },
                { x: 350, y: 35 }, { x: 380, y: 15 }
            ],
            longitudinal: {
                riverBed: Array.from({ length: 11 }, (_, i) => ({
                    distance: i * 200,
                    elevation: 15 - (i * 0.3) - (stationId * 0.5)
                })),
                waterSurface: Array.from({ length: 11 }, (_, i) => ({
                    distance: i * 200,
                    elevation: 18 - (i * 0.3) - (stationId * 0.5)
                }))
            },
            criticalLevels: {
                normal: { min: 0, max: 4.0 },
                siaga: { min: 4.0, max: 6.0 },
                waspada: { min: 6.0, max: 9.0 },
                awas: { min: 9.0, max: 15.0 }
            },
            characteristics: {
                type: "default",
                width_average: 50,
                depth_average: 3.0,
                slope: 0.002,
                roughness: 0.030,
                vegetation: "mixed",
                description: `Default profile for station ${stationId + 1}`
            },
            // Default axis labels untuk fallback
            axisLabels: {
                tma: { min: 0, max: 10.0, interval: 2.0, unit: "m" },
                elevation: { min: 5.0, max: 20.0, interval: 3.0, unit: "mdpl" },
                crossSection: {
                    height: { min: 0, max: 12.0, interval: 2.0, unit: "m" },
                    elevation: { min: 5.0, max: 20.0, interval: 3.0, unit: "mdpl" }
                },
                hydrograph: {
                    discharge: { min: 0, max: 150, interval: 30, unit: "m³/s" },
                    tma: { min: 0, max: 10.0, interval: 2.0, unit: "m" }
                }
            }
        };
    },

    // Load semua profil default jika ada masalah
    loadDefaultProfiles() {
        for (let i = 0; i < 13; i++) {
            this.profiles[i] = this.getDefaultProfile(i);
        }
        this.loaded = true;
        console.log('Loaded default profiles for all 13 PDA stations');
        document.dispatchEvent(new CustomEvent('profilesLoaded'));
    },

    // Fungsi helper untuk mendapatkan cross section
    getCrossSection(stationId) {
        const profile = this.getProfile(stationId);
        return profile.crossSection;
    },

    // Fungsi helper untuk mendapatkan longitudinal profile
    getLongitudinalProfile(stationId) {
        const profile = this.getProfile(stationId);
        return profile.longitudinal;
    },

    // Fungsi helper untuk mendapatkan karakteristik pos
    getCharacteristics(stationId) {
        const profile = this.getProfile(stationId);
        return profile.characteristics;
    },

    // Fungsi helper untuk mendapatkan batas kritis TMA
    getCriticalLevels(stationId) {
        const profile = this.getProfile(stationId);
        console.log(`ProfileLoader.getCriticalLevels(${stationId}):`, profile.criticalLevels);
        return profile.criticalLevels || {
            normal: { min: 0, max: 4.0 },
            siaga: { min: 4.0, max: 6.0 },
            waspada: { min: 6.0, max: 9.0 },
            awas: { min: 9.0, max: 15.0 }
        };
    },

    // Fungsi helper untuk mendapatkan batas kritis Discharge
    getCriticalLevelsDischarge(stationId) {
        const profile = this.getProfile(stationId);
        console.log(`ProfileLoader.getCriticalLevelsDischarge(${stationId}):`, profile.criticalLevelsDischarge);
        return profile.criticalLevelsDischarge || {
            normal: { min: 0, max: 50 },
            siaga: { min: 50, max: 100 },
            waspada: { min: 100, max: 200 },
            awas: { min: 200, max: 400 }
        };
    },

    // Fungsi helper untuk mendapatkan konfigurasi label sumbu
    getAxisLabels(stationId) {
        const profile = this.getProfile(stationId);

        console.log(`%c🔍 getAxisLabels(${stationId}) called`, 'color: orange; font-weight: bold');
        console.log('   profile.axisLabels exists:', !!profile.axisLabels);
        if (profile.axisLabels) {
            console.log('   profile.axisLabels.crossSection exists:', !!profile.axisLabels.crossSection);
            if (profile.axisLabels.crossSection) {
                console.log('   profile.axisLabels.crossSection.height:', profile.axisLabels.crossSection.height);
            }
        }

        // Default fallback dengan struktur lengkap
        const defaultLabels = {
            // Untuk longitudinal profile
            tma: { min: 0, max: 10.0, interval: 2.0, unit: "m" },
            elevation: { min: 5.0, max: 20.0, interval: 3.0, unit: "mdpl" },
            // Untuk cross section
            crossSection: {
                height: { min: 0, max: 12.0, interval: 2.0, unit: "m" },
                elevation: { min: 5.0, max: 20.0, interval: 3.0, unit: "mdpl" }
            },
            // Untuk hydrograph
            hydrograph: {
                discharge: { min: 0, max: 150, interval: 30, unit: "m³/s" },
                tma: { min: 0, max: 10.0, interval: 2.0, unit: "m" }
            }
        };

        if (!profile.axisLabels) {
            console.warn(`⚠️ ProfileLoader.getAxisLabels(${stationId}): No axisLabels found, using defaults`);
            return defaultLabels;
        }

        // Merge dengan default untuk memastikan semua properti ada
        const result = {
            tma: profile.axisLabels.tma || defaultLabels.tma,
            elevation: profile.axisLabels.elevation || defaultLabels.elevation,
            crossSection: profile.axisLabels.crossSection || defaultLabels.crossSection,
            hydrograph: profile.axisLabels.hydrograph || defaultLabels.hydrograph
        };

        console.log(`   ✅ Returning crossSection.height.max: ${result.crossSection.height.max}`);
        return result;
    }
};

// Auto-load ketika DOM ready
document.addEventListener('DOMContentLoaded', function () {
    console.log('%c📌 DOMContentLoaded: Triggering ProfileLoader.loadAllProfiles()', 'color: purple; font-weight: bold');
    ProfileLoader.loadAllProfiles();
});

// Export untuk penggunaan global
window.ProfileLoader = ProfileLoader;