// (() => {
//   // --- SAFETY GUARD ---
//   if (window.__plugins_patched__) return;
//   Object.defineProperty(window, "__plugins_patched__", { value: true, configurable: false });

//   // Simulating one plugin (no platform randomization yet)
//   const pluginSet = [
//     {
//       name: "Chrome PDF Viewer",
//       filename: "internal-pdf-viewer",
//       description: "",
//       mimeTypes: [
//         { type: "application/pdf", suffixes: "pdf", description: "" }
//       ]
//     }
//   ];

//   // Fake MimeType object
//   function FakeMimeType({ type, suffixes, description }) {
//     this.type = type;
//     this.suffixes = suffixes;
//     this.description = description;
//   }

//   // Fake Plugin object
//   function FakePlugin({ name, filename, description, mimeTypes }) {
//     this.name = name;
//     this.filename = filename;
//     this.description = description;
//     const mtObjects = mimeTypes.map(mt => new FakeMimeType(mt));

//     mtObjects.forEach((mt, i) => {
//       this[i] = mt;
//       Object.defineProperty(this, mt.type, {
//         value: mt,
//         enumerable: false
//       });
//     });

//     this.length = mtObjects.length;
//   }

//   // Build fake plugin array
//   const plugins = pluginSet.map(p => new FakePlugin(p));
//   const mimeTypes = pluginSet.flatMap(p => p.mimeTypes.map(mt => new FakeMimeType(mt)));

//   function FakePluginArray(items) {
//     items.forEach((pl, i) => this[i] = pl);
//     this.length = items.length;
//   }

//   FakePluginArray.prototype = Object.create(Array.prototype);
//   FakePluginArray.prototype.item = function(i) { return this[i] || null; };

//   const pluginArray = new FakePluginArray(plugins);
//   const mimeTypeArray = new FakeMimeTypeArray(mimeTypes);

//   // Inject the fake plugin array into the navigator
//   Object.defineProperty(Navigator.prototype, "plugins", {
//     get: () => pluginArray,
//     configurable: true
//   });

//   Object.defineProperty(Navigator.prototype, "mimeTypes", {
//     get: () => mimeTypeArray,
//     configurable: true
//   });

//   // --- Check the result ---
//   console.log("Spoofed Plugins: ", navigator.plugins);
//   console.log("Spoofed MimeTypes: ", navigator.mimeTypes);

// })();



(() => {

  // --- SAFETY GUARD ---
  if (window.__plugins_patched__) return;
  Object.defineProperty(window, "__plugins_patched__", { value: true, configurable: false });

  const REAL_PLUGIN_SETS = {
  "chrome_win": [
    {
      name: "Chrome PDF Viewer",
      filename: "internal-pdf-viewer",
      description: "",
      mimeTypes: [
        { type: "application/pdf", suffixes: "pdf", description: "" },
        { type: "application/x-google-chrome-pdf", suffixes: "pdf", description: "Portable Document Format" }
      ]
    },
    {
      name: "Widevine Content Decryption Module",
      filename: "widevinecdm",
      description: "Enables Widevine licenses for HTML audio/video",
      mimeTypes: [
        { type: "application/x-ppapi-widevine-cdm", suffixes: "", description: "" }
      ]
    }
  ],
  "chrome_mac": [
    {
      name: "Chrome PDF Plugin",
      filename: "internal-pdf-viewer",
      description: "",
      mimeTypes: [
        { type: "application/pdf", suffixes: "pdf", description: "" }
      ]
    },
    {
      name: "Widevine Content Decryption Module",
      filename: "widevinecdm.plugin",
      description: "Enables Widevine licenses for HTML audio/video",
      mimeTypes: [
        { type: "application/x-ppapi-widevine-cdm", suffixes: "", description: "" }
      ]
    }
  ],
  "chrome_linux": [
    {
      name: "Chrome PDF Viewer",
      filename: "internal-pdf-viewer",
      description: "",
      mimeTypes: [
        { type: "application/pdf", suffixes: "pdf", description: "" },
        { type: "application/x-google-chrome-pdf", suffixes: "pdf", description: "Portable Document Format" }
      ]
    },
    {
      name: "Widevine Content Decryption Module",
      filename: "widevinecdm",
      description: "Enables Widevine licenses for HTML audio/video",
      mimeTypes: [
        { type: "application/x-ppapi-widevine-cdm", suffixes: "", description: "" }
      ]
    }
  ]
  };

  // --- UTIL: Random pick ---
  const choice = (arr) => arr[Math.floor(Math.random() * arr.length)];

  function randomPlatform(){
    // Platforms to simulate
    const platforms = ["win", "mac", "linux"];
    return choice(platforms) // Pick one at random
  }

  // --- Random Filename based on simulated platform ---
  function randomFilename(base) {
    const platform = randomPlatform(); // Get the random platform (win, mac, linux)
    const exts = { win: ".dll", mac: ".plugin", linux: ".so" }; // Map platforms to file extensions
    return base + exts[platform]; // Append the appropriate extension based on the platform

  }
  // Pick a realistic set per session (could be Chrome Win, Mac, Edge, etc.)
  const pluginSet = choice(Object.values(REAL_PLUGIN_SETS));

  pluginSet.forEach(p => {
    p.filename = randomFilename(p.filename)
  })

  // Build Plugin & MimeType objects like native
  function FakeMimeType({ type, suffixes, description }, plugin) { //It’s a reference to the plugin object that owns this MimeType.
    this.type = type;
    this.suffixes = suffixes;
    this.description = description;
    this.enabledPlugin = plugin;
  }

  function FakePlugin({ name, filename, description, mimeTypes }) {
    this.name = name;
    this.filename = filename;
    this.description = description;

    const mtObjects = mimeTypes.map(mt => new FakeMimeType(mt, this));

    // Indexed + named access
    mtObjects.forEach((mt, i) => {
      this[i] = mt;
      Object.defineProperty(this, mt.type, {
        value: mt,
        enumerable: false
      });
    });

    this.length = mtObjects.length;
  }

  // Build PluginArray
  const plugins = pluginSet.map(p => new FakePlugin(p));
  const mimeTypes = pluginSet.flatMap(p => p.mimeTypes.map(mt => new FakeMimeType(mt, p)));

  function FakePluginArray(items) {
    items.forEach((pl, i) => this[i] = pl);
    this.length = items.length;
  }

  FakePluginArray.prototype = Object.create(Array.prototype);
  FakePluginArray.prototype.item = function(i) { return this[i] || null; };
  FakePluginArray.prototype.namedItem = function(name) {
    return this[Array.from(this).findIndex(p => p.name === name)] || null;
  };

  function FakeMimeTypeArray(items) {
    items.forEach((mt, i) => this[i] = mt);
    this.length = items.length;
  }
  FakeMimeTypeArray.prototype = Object.create(Array.prototype);
  FakeMimeTypeArray.prototype.item = function(i) { return this[i] || null; };
  FakeMimeTypeArray.prototype.namedItem = function(name) {
    return this[Array.from(this).findIndex(mt => mt.type === name)] || null;
  };

  const pluginArray = new FakePluginArray(plugins);
  const mimeTypeArray = new FakeMimeTypeArray(mimeTypes);

  // --- DEFINE ON NAVIGATOR ---
  Object.defineProperty(Navigator.prototype, "plugins", {
    get: () => pluginArray,
    configurable: true
  });

  Object.defineProperty(Navigator.prototype, "mimeTypes", {
    get: () => mimeTypeArray,
    configurable: true
  });


  // Defensive sealing: This ensures the plugin list behaves like a real browser’s read-only plugin array.
  Object.freeze(pluginArray);
  Object.freeze(mimeTypeArray);
  Object.freeze(Navigator.prototype.plugins);
  Object.freeze(Navigator.prototype.mimeTypes);

//     Object.freeze prevents any changes to the object itself:

//     You cannot add new properties.

//     You cannot remove properties.

//     You cannot change existing property values.
})();

