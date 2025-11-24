// 🎯 What is "WebDriver"?
// WebDriver is a telltale sign that reveals: "This browser is being controlled by automation software!" This script's job is to hide that evidence.


// --- webdriver-clean.js ---
(() => {
  if (window.__wd_cleaned__) return;
  Object.defineProperty(window, "__wd_cleaned__", { value: true, configurable: false });

  const cleanProto = (nav=navigator) => {
    const proto = (nav && Object.getPrototypeOf(nav)) || Navigator.prototype;

    try { Reflect.deleteProperty(nav, 'webdriver'); } catch (_) {}
    try { Reflect.deleteProperty(proto, 'webdriver'); } catch (_) {}

    // Override configurable getters
    if (nav && "webdriver" in nav) {
      try { Object.defineProperty(nav, "webdriver", { get: () => undefined, configurable: true }); } catch (_) {}
    }
    if (proto && proto.hasOwnProperty('webdriver')) {
      try { Object.defineProperty(proto, "webdriver", { get: () => undefined, configurable: true }); } catch (_) {}
    }

    // Diagnostics: return a full report
    const desc = Object.getOwnPropertyDescriptor(proto, 'webdriver');
    return {
      inNavigator: 'webdriver' in nav,
      descOnProto: desc ? { ...desc } : null,
      ownOnNav: Object.prototype.hasOwnProperty.call(nav, 'webdriver'),
      keys: Object.keys(nav).includes('webdriver'),
      protoChainOk: Object.getPrototypeOf(nav) === Navigator.prototype,
      gettersLeft: desc && typeof desc.get === 'function' ? ['webdriver'] : [],
    };
  };

  const result = cleanProto(navigator);

  // Hook same-origin iframes
  const hookFrame = (frame) => {
    try {
      const cw = frame.contentWindow;
      if (cw && cw.navigator) cleanProto(cw.navigator);
    } catch (_) {}
  };

  try {
    const mo = new MutationObserver((muts) => {
      for (const m of muts) {

      // m.addedNodes contains actual DOM nodes - not just HTML elements. This includes: Elements (<div>, <iframe>, <script>), Text nodes, Comment nodes
      //m.addedNodes: A list of all nodes that were JUST added in this change, i.e NodeList (array-like collection of DOM nodes), some could be iframe: "// <iframe src="chat.html"></iframe>", divs, any node containing an iframe: "// <div><p>Hello</p><iframe src="ad.html"></iframe></div> gets added"
        for (const node of m.addedNodes) { // Several elements added at once, m.addedNodes = [divElement, scriptElement, iframeElement]  // Multiple nodes
          
          //if node exists and node tagName is equal to iframe
          if (node && node.tagName === 'IFRAME') hookFrame(node);

          // 2. Does this node contain any iframes inside it?
          if (node && node.querySelectorAll) node.querySelectorAll('iframe').forEach(hookFrame);
        }
      }
    });

    // childList: true : means "Watch for direct children being added or removed"
    // subtree: true: means "Watch EVERYTHING inside the element too - all descendants!"
    mo.observe(document.documentElement || document, { childList: true, subtree: true });
  } catch (_) {}

  try {
    const origAppend = Node.prototype.appendChild;
    Node.prototype.appendChild = new Proxy(origAppend, {
      apply(target, thisArg, args) {
        const el = args && args[0];
        const ret = Reflect.apply(target, thisArg, args);
        if (el && el.tagName === 'IFRAME') hookFrame(el);
        return ret;
      }
    });
  } catch (_) {}

  // This line creates a hidden diagnostic report that's incredibly useful for debugging and verification.
  Object.defineProperty(navigator, '__wd_check__', { value: result, enumerable: false, configurable: false });
})();
