function myMimeType({type, suffixes, description}, plugin){
    this.type=type
    this.suffixes=suffixes
    this.description=description
    this.enableplugin=plugin // Notice [Circular *1] → that means the MIME type points back to the plugin, and the plugin points to the MIME type → a circular reference, just like in the real browser.
}

function myPlugin({name, filename, description, mimeTypes}){
    this.name=name,
    this.filename=filename,
    this.description=description

    // map returns an array
    const myobj = mimeTypes.map(mt => new myMimeType(mt, this));
    // console.log(this) // myPlugin {name: 'Chrome PDF Viewer', filename: 'internal-pdf-viewer', description: 'chrome Browsser plug'}
    // console.log(myobj) // a list


    myobj.forEach((mt, i) => {
      this[i] = mt;
      Object.defineProperty(this, mt.type, {
        value: mt,
        enumerable: false
      });
    });

    this.length = myobj.length

    // console.log("THIS: ",this)
    // console.log(this[0] === myobj[0])
    // console.log(this[1] === myobj[1])
}

chrome = {
            name: "Chrome PDF Viewer",
            filename: "internal-pdf-viewer",
            description: "chrome Browsser plug",
            mimeTypes: [
                { type: "application/pdf", suffixes: "pdf", description: "" },
                { type: "application/x-google-chrome-pdf", suffixes: "pdf", description: "Portable Document Format" }
            ]
            }


const pluginset = [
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
      filename: "widevinecdm.dll",
      description: "Enables Widevine licenses for HTML audio/video",
      mimeTypes: [
        { type: "application/x-ppapi-widevine-cdm", suffixes: "", description: "" }
      ]
    }
  ]


const plugin = new myPlugin(chrome)

console.log("PLUGINSET: ", pluginset)
const plugins = pluginset.map(p => new myPlugin(p))
console.log("plugins: ", plugins)

const mimtype = pluginset.flatMap(p => p.mimeTypes.map(mt => new myMimeType(mt, p)))
console.log("MIMETYPE: ", mimtype)

function FakePluginArray(items) {
    items.forEach((pl, i) => this[i] = pl);
    this.length = items.length;
  }

FakePluginArray.prototype = Object.create(Array.prototype)
FakePluginArray.prototype.item = function(i){ return this[i]}
FakePluginArray.prototype.namedItem = function(name){
  return Array.from(this)
}

function FakeMimeTypeArray(items) {
    items.forEach((pl, i) => this[i] = pl);
    this.length = items.length;
  }


FakeMimeTypeArray.prototype = Object.create(Array.prototype)
FakeMimeTypeArray.prototype.item = function(i){ return this[i]}
FakeMimeTypeArray.prototype.namedItem = function(name){
  return Array.from(this)
}

const mimetypeArray = new FakeMimeTypeArray(mimtype)
console.log("MimetypeArray: ", mimetypeArray)
console.log("MimetypeNameItem: ", mimetypeArray.namedItem('application/pdf'))


const pluginArray = new FakeMimeTypeArray(plugins)
console.log("PluginArray: ", pluginArray)
console.log("PluginNamedItem: ", pluginArray.namedItem('application/pdf'))












// const pluginArray = []

// for(const p of pluginset){
//   new myPlugin(p)
// }

// const mimeArray = []
// for (const p of pluginset){
//   for(const mt of p.mimeTypes){
//     console.log(new myMimeType(mt, p));
//   }
// }

// console.log(mimeArray)






