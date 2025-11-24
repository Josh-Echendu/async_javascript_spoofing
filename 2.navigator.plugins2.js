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
