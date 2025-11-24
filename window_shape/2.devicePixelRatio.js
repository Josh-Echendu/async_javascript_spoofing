/**
 * Advanced Mobile Display Properties Spoofer
 * Targets: window.devicePixelRatio, screen.pixelDepth, screen.colorDepth
 * Anti-bot evasion for DataDome, PerimeterX, etc.
 * 
 * @description Production-ready display properties spoofing for mobile browser automation
 * @version 1.0.0
 * @license MIT
 */

(() => {
    if(window.__device_Pixel_Ratio__) return;
    Object.defineProperty(window, '__device_Pixel_Ratio__', {
        value: true,
        configurable: false,
        enumerable: false
    });

    /**
     * Detect headless browsers by checking for common headless indicators
     * This prevents spoofing in automated environments where it's not needed
     */

    if(window.chrome && !window.chrome.runtime){
        Object.defineProperty(window.chrome, 'runtime', {
            value: {},
            configurable: false,
            enumerable: true,
            writable: false
        });
    }
    function isHeadedBrowser() {

        // Check for headless indicators
        const headlessIndicators = [
            navigator.webdriver,
            navigator.plugins.length === 0,
            navigator.languages === '',
            window.chrome && !window.chrome.runtime,
            document.__webdriver_script_fn, // Some automation frameworks inject hidden properties into the page. __webdriver_script_fn is one of those “automation fingerprints.”
            document.$cdc_asdjflasutopfhvcZLmcfl_
        ];

        if(headlessIndicators.some(indicator => !!indicator)){
            console.warn('[Display Spoofer] Skipping - headless browser detected');
            return false;
        }

        return true;
    }

    if(!isHeadedBrowser()){
        return;
    }
    
    // =========================================================================
    // DEVICE PROFILES DATABASE
    // =========================================================================
    
    /**
     * Realistic mobile device profiles with accurate display properties
     * devicePixelRatio: Ratio of physical pixels to CSS pixels (common: 2x, 3x for retina)
     * pixelDepth/colorDepth: Typically 24 for modern devices (16.7 million colors)
     */

    const DEVICE_PROFILES = [
        {
            name: 'IPHONE_14',  //just a label so you know this is iPhone 14.
            devicePixelRatio: 3, //means each CSS pixel = 3 physical pixels 
            pixelDepth: 24, // means each pixel can show 24 bits of color (16M colors).
            colorDepth: 24, // usually the same as pixelDepth (for consistency).         
            resolution: '1170 × 2532', // the total physical resolution (width × height).
            description: 'iPhone 14 with 3x retina display' //just a human-readable explanation of what this profile represents.
        },

        {
            name: 'SAMSUNG_S21',
            devicePixelRatio: 2.5,    // Dynamic AMOLED 2X
            pixelDepth: 24,
            colorDepth: 24,
            resolution: '1080 × 2400',
            description: 'Samsung Galaxy S21 with 2.5x display'
        },
        {
            name: 'PIXEL_8',
            devicePixelRatio: 2,      // Actua display
            pixelDepth: 24,
            colorDepth: 24,
            resolution: '1080 × 2400',
            description: 'Google Pixel 8 with 2x display'
        },
        {
            name: 'ONEPLUS_9',
            devicePixelRatio: 2.5,    // Fluid AMOLED
            pixelDepth: 24,
            colorDepth: 24,
            resolution: '1080 × 2400',
            description: 'OnePlus 9 with 2.5x display'
        }
    ];
    
    // =========================================================================
    // SESSION MANAGEMENT
    // =========================================================================
    
    const SESSION_STORAGE_KEY = 'display_spoof_profile_index';
    
    /**
     * Get or create session profile with persistence across reloads
     * Uses sessionStorage to maintain consistency during browser session
     */
    function getSessionProfile() {
        try {
            // Try to retrieve existing profile from session storage
            const storedIndex = sessionStorage.getItem(SESSION_STORAGE_KEY);
            
            if (storedIndex !== null) {
                const profileIndex = parseInt(storedIndex, 10);
                if (DEVICE_PROFILES[profileIndex]) {
                    console.log(`[Display Spoofer] Using existing profile: ${DEVICE_PROFILES[profileIndex].name}`);
                    return DEVICE_PROFILES[profileIndex];
                }
            }
            
            // Select new random profile for this session
            const randomIndex = Math.floor(Math.random() * DEVICE_PROFILES.length);
            const selectedProfile = DEVICE_PROFILES[randomIndex];
            
            // Persist selection for session consistency
            sessionStorage.setItem(SESSION_STORAGE_KEY, randomIndex.toString());
            
            console.log(`[Display Spoofer] Selected new profile: ${selectedProfile.name}`);
            return selectedProfile;
            
        } catch (error) {
            // Fallback to first profile if sessionStorage fails
            console.warn('[Display Spoofer] Session storage failed, using default profile');
            return DEVICE_PROFILES[0];
        }
    }
    
    const profile = getSessionProfile();
    
    // =========================================================================
    // PROPERTY VALIDATION & CONSISTENCY
    // =========================================================================
    
    /**
     * Validate that display properties make technical sense
     * devicePixelRatio should be realistic (1-4 for mobile devices)
     * pixelDepth/colorDepth should match (typically 24 for modern devices)
     */
    function validateDisplayProperties() {
        // Validate devicePixelRatio range
        if (profile.devicePixelRatio < 1 || profile.devicePixelRatio > 4) {
            throw new Error(`Invalid devicePixelRatio: ${profile.devicePixelRatio}. Must be between 1-4 for mobile devices`);
        }
        
        // Validate depth properties (common values: 16, 24, 30, 32)
        const validDepths = [16, 24, 30, 32];
        if (!validDepths.includes(profile.pixelDepth)) {
            console.warn(`[Display Spoofer] Unusual pixelDepth: ${profile.pixelDepth}. Common values are 16, 24, 30, 32`);
        }
        
        // Ensure colorDepth matches pixelDepth (standard behavior)
        if (profile.colorDepth !== profile.pixelDepth) {
            console.warn('[Display Spoofer] colorDepth differs from pixelDepth - may appear inconsistent');
        }
        
        console.log(`[Display Spoofer] Validation passed for ${profile.name}`);
    }
    
    validateDisplayProperties();
    
    // =========================================================================
    // ADVANCED NATIVE GETTER CREATION
    // =========================================================================
    
    /**
     * Creates getter functions that appear identical to native browser code
     * Critical for avoiding Function.toString() detection by anti-bot systems
     */
    function createNativeLikeGetter(value, propertyName) {
        // Create a function that returns the spoofed value
        const getterFunction = function() {
            return value;
        };
        
        // Make the function appear native when inspected
        Object.defineProperty(getterFunction, 'toString', {
            value: function() {
                // This exact string format matches native browser getters
                return `function get ${propertyName}() { [native code] }`;
            },
            writable: false,
            enumerable: false,
            configurable: false
        });
        
        // Additional native-like characteristics
        Object.defineProperty(getterFunction, 'name', {
            value: `get ${propertyName}`,
            writable: false,
            enumerable: false,
            configurable: false
        });
        
        return getterFunction;
    }
    
    // =========================================================================
    // PROPERTY SPOOFING ENGINE
    // =========================================================================
    
    /**
     * Applies sophisticated patches to display properties
     * Uses non-configurable descriptors to prevent redefinition by anti-bot scripts
     */
    function spoofDisplayProperties() {
        const spoofingTargets = [
            {
                object: window,
                property: 'devicePixelRatio',
                value: profile.devicePixelRatio,
                description: 'Ratio of physical to CSS pixels (critical for retina detection)'
            },
            {
                object: window.screen,
                property: 'pixelDepth',
                value: profile.pixelDepth,
                description: 'Bits per pixel for screen (typically 24 for modern devices)'
            },
            {
                object: window.screen,
                property: 'colorDepth',
                value: profile.colorDepth,
                description: 'Bits per color component (should match pixelDepth)'
            }
        ];
        
        spoofingTargets.forEach(target => {
            try {
                // Check if object and property exist
                if (!target.object || !(target.property in target.object)) {
                    console.warn(`[Display Spoofer] Target not found: ${target.property}`);
                    return;
                }
                
                // Store original value for reference (not used, just for logging)
                const originalValue = target.object[target.property];
                
                // Create advanced property descriptor
                const spoofedDescriptor = {
                    get: createNativeLikeGetter(target.value, target.property),
                    set: function() {
                        // Silent fail - mimics native read-only property behavior
                        // Anti-bot systems try to set properties to detect proxies
                    },
                    enumerable: false,      // Show up in for...in loops like native properties
                    configurable: false    // CRITICAL: Prevent redefinition by security scripts
                };
                
                // Apply the spoof
                Object.defineProperty(target.object, target.property, spoofedDescriptor);
                
                console.log(`[Display Spoofer] ✅ ${target.property} spoofed: ${originalValue} → ${target.value}`);
                
            } catch (error) {
                console.error(`[Display Spoofer] ❌ Failed to spoof ${target.property}:`, error);
            }
        });
    }
    
    // =========================================================================
    // ANTI-DETECTION ENHANCEMENTS
    // =========================================================================
    
    /**
     * Additional measures to avoid detection by advanced anti-bot systems
     */
    function applyAntiDetectionMeasures() {
        try {
            // 1. Prevent property redefinition attempts
            if (window.screen) {
                Object.preventExtensions(window.screen);
            }
            
            // 2. Spoof related screen properties for consistency
            const relatedScreenProps = ['availWidth', 'availHeight', 'width', 'height'];
            relatedScreenProps.forEach(prop => {
                if (window.screen && prop in window.screen) {
                    try {
                        Object.defineProperty(window.screen, prop, {
                            configurable: false,
                            writable: false
                        });
                    } catch (e) {
                        // Silent fail - some properties may already be locked
                    }
                }
            });
            
            // 3. Protect against descriptor inspection attacks
            protectDescriptorInspections();
            
        } catch (error) {
            // Non-critical - silent fail for anti-detection measures
        }
    }
    
    /**
     * Protects against anti-bot systems that inspect property descriptors
     */
    function protectDescriptorInspections() {
        const properties = ['devicePixelRatio', 'pixelDepth', 'colorDepth'];
        
        properties.forEach(prop => {
            try {
                // Get the descriptor we just set
                const descriptor = Object.getOwnPropertyDescriptor(
                    prop === 'devicePixelRatio' ? window : window.screen, 
                    prop
                );
                
                if (descriptor && descriptor.get) {
                    // Make the getter's properties non-configurable
                    Object.defineProperty(descriptor.get, 'name', { 
                        configurable: false,
                        writable: false 
                    });
                    Object.defineProperty(descriptor.get, 'toString', { 
                        configurable: false,
                        writable: false 
                    });
                }
            } catch (e) {
                // Silent fail for protection measures
            }
        });
    }
    
    // =========================================================================
    // RUNTIME CONSISTENCY MONITOR
    // =========================================================================
    
    /**
     * Monitors spoofed properties to ensure they remain consistent
     * Some anti-bot systems try to modify properties to detect proxies
     */
    function startConsistencyMonitor() {
        let checkCount = 0;
        const maxChecks = 5; // Limited monitoring to avoid performance impact
        
        const monitorInterval = setInterval(() => {
            if (checkCount++ >= maxChecks) {
                clearInterval(monitorInterval);
                return;
            }
            
            // Verify property values remain consistent
            verifyPropertyConsistency();
            
        }, 2000); // Check every 2 seconds
    }
    
    function verifyPropertyConsistency() {
        const expectedValues = {
            'devicePixelRatio': profile.devicePixelRatio,
            'pixelDepth': profile.pixelDepth,
            'colorDepth': profile.colorDepth
        };
        
        Object.keys(expectedValues).forEach(prop => {
            const currentValue = prop === 'devicePixelRatio' 
                ? window[prop] 
                : window.screen[prop];
            
            if (currentValue !== expectedValues[prop]) {
                console.warn(`[Display Spoofer] Property ${prop} changed! Reapplying spoof...`);
                spoofDisplayProperties(); // Reapply if detected change
            }
        });
    }
    
    // =========================================================================
    // EXECUTION CONTROLLER
    // =========================================================================
    
    /**
     * Main initialization function with proper error handling
     */
    function initializeDisplaySpoof() {
        try {
            console.log('[Display Spoofer] 🚀 Initializing mobile display spoofing...');
            
            // Phase 1: Apply core property spoofing
            spoofDisplayProperties();
            
            // Phase 2: Enhance anti-detection measures
            applyAntiDetectionMeasures();
            
            // Phase 3: Start consistency monitoring
            startConsistencyMonitor();
            
            console.log(`[Display Spoofer] ✅ Successfully initialized with ${profile.name}`);
            console.log(`[Display Spoofer] 📊 devicePixelRatio: ${profile.devicePixelRatio}x`);
            console.log(`[Display Spoofer] 🎨 colorDepth: ${profile.colorDepth}-bit`);
            
            // Verify spoofing worked
            verifySpoofingEffectiveness();
            
        } catch (error) {
            console.error('[Display Spoofer] ❌ Initialization failed:', error);
        }
    }
    
    /**
     * Final verification that spoofing is effective
     */
    function verifySpoofingEffectiveness() {
        console.log('[Display Spoofer] 🔍 Verification report:');
        console.log(`- devicePixelRatio: ${window.devicePixelRatio} (native-looking: ${window.devicePixelRatio.toString()})`);
        console.log(`- screen.pixelDepth: ${window.screen.pixelDepth}`);
        console.log(`- screen.colorDepth: ${window.screen.colorDepth}`);
        console.log(`- Configurable: ${Object.getOwnPropertyDescriptor(window, 'devicePixelRatio')?.configurable === false}`);
    }
    
    // =========================================================================
    // EXECUTION START
    // =========================================================================
    
    // Wait for DOM to be ready, then initialize
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeDisplaySpoof);
    } else {
        // DOM already ready, execute immediately
        initializeDisplaySpoof();
    }
    
})();
