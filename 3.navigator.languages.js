// // 3.navigator.languages.js - Optimized version
// (function() {
//     'use strict';
    
//     // STEP 1: CHECK if we already ran
//     if (window.__languages_spoofed__) return;
//     Object.defineProperty(window, '__languages_spoofed__', {
//         value: true,
//         configurable: false
//     });
    
//     // STEP 2: TRY to spoof languages (this is the main work)
//     const languagesMap = {
//         'US': ['en-US', 'fr', 'es', 'de'],
//         'FR': ['fr', 'en-US', 'es', 'de'],
//         'CA': ['fr-CA', 'en-CA', 'es', 'de'],
//         'MX': ['es-MX', 'en-US', 'fr', 'de'],
//         'GB': ['en-GB', 'fr', 'de', 'es'],
//         'DE': ['de', 'en-US', 'fr', 'es'],
//         'IN': ['hi', 'en-IN', 'bn', 'te'],
//         'BR': ['pt-BR', 'es', 'en-US', 'fr'],
//         'ES': ['es', 'en-US', 'fr', 'de']
//     };

//     function getRegionFromIP() {
//         const regions = Object.keys(languagesMap);
//         return regions[Math.floor(Math.random() * regions.length)];
//     }

//     function randomizeLanguages(languages) {
//         const shuffled = [...languages];
//         for (let i = shuffled.length - 1; i > 0; i--) {
//             const j = Math.floor(Math.random() * (i + 1));
//             [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
//         }
//         return shuffled;
//     }

//     const spoofedLanguages = (() => {
//         const region = getRegionFromIP();
//         let selectedLanguages = languagesMap[region] || ['en-US', 'fr', 'es', 'de'];
//         selectedLanguages = randomizeLanguages(selectedLanguages);
//         const numLanguages = Math.floor(Math.random() * 4) + 2;
//         return selectedLanguages.slice(0, numLanguages);
//     })();

//     window.__EXPORT__ = {
//         languages: spoofedLanguages
//     }


//     // Optimized cleanup and assignment function
//     function overrideLanguageProperties(target) {

//         try {
//             const proto = Object.getPrototypeOf(target) || target.__proto__;
//             try { Reflect.deleteProperty(target, 'languages'); } catch (_) {}
//             try { Reflect.deleteProperty(target, 'language'); } catch (_) {}

//             try { Reflect.deleteProperty(proto, 'languages'); } catch (_) {}
//             try { Reflect.deleteProperty(proto, 'language'); } catch (_) {}
            
//             Object.defineProperty(target, 'languages', {
//                 get: () => spoofedLanguages,
//                 configurable: false,
//                 enumerable: true
//             });

//             Object.defineProperty(target, 'language', {
//                 get: () => spoofedLanguages[0],
//                 configurable: false,
//                 enumerable: true
//             });

//             function patchGetterNative(property, target) {
//                 const descriptor = Object.getOwnPropertyDescriptor(target, property);
//                 if (!descriptor || typeof descriptor.get !== 'function') return;

//                 descriptor.get.toString = () => `function get ${property}() { [native code] }`;

//                 Object.defineProperty(target, property, {
//                     get: descriptor.get,
//                     enumerable: descriptor.enumerable,
//                     configurable: descriptor.configurable
//                 });
//             }
//             if(proto){
//                 patchGetterNative('languages', proto);
//                 patchGetterNative('language',  proto);
//             }
            
//             return true;
//         } catch (e) {
//             console.warn('Override failed for:', target, e);
//             return false;
//         }
//     }

//     // Patch main page
//     overrideLanguageProperties(Navigator.prototype);
//     overrideLanguageProperties(navigator, Object.getPrototypeOf(navigator));

//     // Patch iframes
//     const patchIframe = iframe => {
//         try {
//             const win = iframe.contentWindow;
//             if (win && win.navigator) {
//                 overrideLanguageProperties(win.navigator);
//             }
//         } catch (err) {
//             console.warn("Could not patch iframe:", err);
//         }
//     };

//     const safeSetupIframe = (iframe) => {
//         if(!iframe || !iframe.tagName || iframe.tagName !== 'IFRAME') return;

//         const attempt = () => {
//             try{
//                 if(iframe.contentWindow){
//                     patchIframe(iframe);
//                 } else {
//                     // Retry after 50ms until iframe is ready incase iframe hasnt fully loaded
//                     setTimeout(attempt, 50)
//                 }
//             }
//             catch(err) {
//                 console.warn("Error patching iframe: ", err);
//             }
//         }
//         attempt();
//     }

//     //mutation observer
//     try{
//         const mo = new MutationObserver((muts) => {
//             for(const m of muts) {
//                 for(const node of m.addedNodes) {
//                     try {
//                         if(node && node.tagName === 'IFRAME') safeSetupIframe(node);
//                         if(node && node.querySelectorAll) {
//                             node.querySelectorAll('iframe').forEach(iframe => {
//                                 try {
//                                     safeSetupIframe(iframe);
//                                 } catch(e) {
//                                     console.warn("iframe patch failed:", e);
//                                 }
//                             });
//                         }
//                     } catch(e) {
//                         console.warn("Error processing node:", e);
//                     }
//                 }
//             }
//         });

//         mo.observe(document.documentElement || document, { childList: true, subtree: true });
//     } catch (e) { console.warn("Error processing node:", e); }

//     //appendchild
//     try{
//         const origAppend = Node.prototype.appendChild
//         Node.prototype.appendChild = new Proxy(origAppend, {
//             apply(target, thisArg, args){
//                 const el = args && args[0];
//                 const ret = Reflect.apply(target, thisArg, args);
//                 if(el && el.tagName === 'IFRAME') safeSetupIframe(el);
//                 if(el && el.querySelectorAll) el.querySelectorAll('iframe').forEach(iframe => safeSetupIframe(iframe));
//                 return ret
//             }
//         })
//     }
//     catch(e){
//         console.warn("AppendChild spoofing failed: ", e);
//         return false
//     }

//     //webworkers (postMessage, onmessage)
//     //webworkers (General)
//     const descLangs = Object.getOwnPropertyDescriptor(Navigator.prototype, 'languages');
//     const descLang  = Object.getOwnPropertyDescriptor(Navigator.prototype, 'language');

//     return {
//         status: window.__languages_spoofed__ ? "success" : "partial",
//         navigatorLanguages: navigator.languages,
//         navigatorLanguage: navigator.language,
//         getterLanguagesSource: descLangs?.get?.toString(),
//         getterLanguageSource: descLang?.get?.toString(),
//         spoofed: Array.isArray(navigator.languages) && navigator.languages.length > 0,
//         status: window.__languages_spoofed__ ? "success" : "partial",
//         NavProtolanguages: Navigator.prototype.languages,
//         NavProtolanguage: Navigator.prototype.language,
//         hasOwnLanguages: navigator.hasOwnProperty('languages'),
//         hasOwnLanguage: navigator.hasOwnProperty('language'),
//         export: window.__EXPORT__,

//         //condition ? valueIfTrue : valueIfFalse
//         message: window.__languages_spoofed__ // "If the condition is true, use the first value. If false, use the second value."
//             ? "Navigator languages spoofed successfully" 
//             : "Partial spoofing achieved"
//     };

// })();