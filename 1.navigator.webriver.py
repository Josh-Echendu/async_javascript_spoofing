import asyncio
import os
from pydoll.browser import Chrome
from pydoll.browser.options import ChromiumOptions
from pydoll.commands.runtime_commands import RuntimeCommands
from pydoll.commands.page_commands import PageCommands
from pydoll.commands.network_commands import NetworkCommands
from functools import partial

# Session Folder for persistent session data
session_folder = "/Users/joshua.echendu/Documents/pydoll/javascript_spoofing/java"
os.makedirs(session_folder, exist_ok=True)

# Read JavaScript injection sources
INJECTION_SOURCE_USERAGENT = open("5.userAgent.js", 'r', encoding='utf-8').read()
INJECTION_SOURCE_WEBDRIVER = open("1.webdriver-clean.js", "r", encoding="utf-8").read()
INJECTION_SOURCE_LANGUAGES = open("3.navigator.languages.js", 'r', encoding='utf-8').read()
INJECTION_SOURCE_USERAGENT_DATA = open("6.userAgentData.js", 'r', encoding='utf-8').read()
INJECTION_SOURCE_PLATFORMS = open("4.navigator.platform.js", 'r', encoding='utf-8').read()
INJECTION_SOURCE_HARDWARE_CONCURRENCY = open("7.hardwareconcurrency.js", 'r', encoding='utf-8').read()
INJECTION_SOURCE_DEVICE_MEMORY = open("8.devicememory.js", 'r', encoding='utf-8').read()
INJECTION_SOURCE_MAX_TOUCH_POINTS = open("9.maxTouchPoints.js", 'r', encoding='utf-8').read()


# window size spoofing
INJECTION_SOURCE_OUTERHEIGHT_OUTERWIDTH = open("/Users/joshua.echendu/Documents/pydoll/javascript_spoofing/window_shape/1.outerheight_outerwidth.js", 'r', encoding='utf-8').read()
INJECTION_SOURCE_MEDIA_QUERY = open("/Users/joshua.echendu/Documents/pydoll/javascript_spoofing/window_shape/3.mediaQuery.js", 'r', encoding='utf-8').read()
# INJECTION_SOURCE_DEVICE_PIXEL_RATIO = open("/Users/joshua.echendu/Documents/pydoll/javascript_spoofing/window_shape/2.devicePixelRatio.js", 'r', encoding='utf-8').read()


glo_frame_id = []

async def on_request_sent(tab, event):

    frame_id = event.get('params', {}).get('frameId')

    if not glo_frame_id:
        print(f"frame_id: ", frame_id)
        glo_frame_id.append(frame_id)



        # Inject JavaScript using multiple methods
        await inject_js_multiple_ways(tab, INJECTION_SOURCE_WEBDRIVER, "WebDriver Clean", frame_id)
        # await inject_js_multiple_ways(tab, INJECTION_SOURCE_LANGUAGES, "Languages Spoof", frame_id)
        await inject_js_multiple_ways(tab, INJECTION_SOURCE_USERAGENT_DATA, "user_agent_data Spoof", frame_id)
        await inject_js_multiple_ways(tab, INJECTION_SOURCE_PLATFORMS, "Platform Spoof", frame_id)
        await inject_js_multiple_ways(tab, INJECTION_SOURCE_USERAGENT, "userAgent Spoof", frame_id)
        await inject_js_multiple_ways(tab, INJECTION_SOURCE_HARDWARE_CONCURRENCY, "hardware_concurrency Spoof", frame_id)
        await inject_js_multiple_ways(tab, INJECTION_SOURCE_DEVICE_MEMORY, "device_memory Spoof", frame_id)
        await inject_js_multiple_ways(tab, INJECTION_SOURCE_MAX_TOUCH_POINTS, "max_touch_points Spoof", frame_id)
        await inject_js_multiple_ways(tab, INJECTION_SOURCE_OUTERHEIGHT_OUTERWIDTH, "outerHeight_outerWidth Spoof", frame_id)
        await inject_js_multiple_ways(tab, INJECTION_SOURCE_MEDIA_QUERY, "mediaQuery Spoof", frame_id)
        # await inject_js_multiple_ways(tab, INJECTION_SOURCE_DEVICE_PIXEL_RATIO, "device_pixel_ratio Spoof", frame_id)
        return

    else:
        return 
    

async def inject_js_multiple_ways(tab=None, injection_source=None, script_name=None, frame_id=None):
    print("frameid: ", frame_id)
    print(f"Injecting {script_name} using multiple methods...")
    
    # Method 1: Add script to evaluate on new document (primary)
    try:
        result1 = await tab._connection_handler.execute_command(
            PageCommands.add_script_to_evaluate_on_new_document(
                source=injection_source
            )
        )
        print(f"{script_name} method 1 (on new doc) result:", result1)
    except Exception as e:
        print(f"{script_name} method 1 failed:", str(e))
    
    # Method 2: Direct evaluation (secondary)
    try:
        result2 = await tab._connection_handler.execute_command(
            RuntimeCommands.evaluate(
                expression=injection_source,
                await_promise=True,
                return_by_value=True
            )
        )
        print(f"{script_name} method 2 (direct eval) result:", result2)
    except Exception as e:
        print(f"{script_name} method 2 failed:", str(e))
    
    # # Method 3: Execute in isolated world (tertiary)
    # try:
    #     result3 = await tab._connection_handler.execute_command(
    #         PageCommands.create_isolated_world(
    #             frame_id=frame_id,
    #             grant_universal_access=True,
    #             world_name="ISOLATED"
    #         )
    #     )
    #     print(f"{script_name} method 3 (isolated world) result:", result3)
    #     context_id = result3['result']['executionContextId']
    #     print(context_id)

    #     cmd = RuntimeCommands.evaluate(
    #         expression=injection_source,
    #         context_id=context_id,
    #         return_by_value=True,
    #         await_promise=True
    #     )
        
    #     # EXECUTE THE COMMAND (this was missing)
    #     result4 = await tab._connection_handler.execute_command(cmd)
    #     print(f"{script_name} method 3 (evaluate in isolated world) result:", result4)

    # except Exception as e:
    #     print(f"{script_name} method 3 failed:", str(e))

    
    return True

async def run():
    options = ChromiumOptions()
    options.add_argument("--user-agent=Mozilla/5.0 (iPhone; CPU iPhone OS 13_7 like Mac OS X) AppleWebKit/605.1.17 (KHTML, like Gecko) CriOS/124.0.7230.128 Mobile/17H748 Safari/604.1")
    options.binary_location = "/Applications/Google Chrome 2.app/Contents/MacOS/Google Chrome"
    
    # Performance & Behavior Options


    # Appearance Options
    options.add_argument('--start-maximized')
    options.add_argument('--window-size=1920,1080')
    options.add_argument('--hide-scrollbars')

    # Privacy & Security
    options.add_argument('--disable-infobars')
    options.add_argument(f"--user-data-dir={session_folder}")
    options.add_argument("--disable-web-security")
    options.add_argument("--allow-running-insecure-content")

    async with Chrome(options=options) as browser:
        tab = await browser.start()

        await tab._connection_handler.execute_command(NetworkCommands.enable())
        await tab.on("Network.requestWillBeSent", partial(on_request_sent, tab))

        # Bypass page's Content Security Policy
        await tab._connection_handler.execute_command(
            PageCommands.set_bypass_csp(enabled=True)
        )

        # # Inject JavaScript using multiple methods
        # await inject_js_multiple_ways(tab, INJECTION_SOURCE_WEBDRIVER, "WebDriver Clean")
        # await inject_js_multiple_ways(tab, INJECTION_SOURCE_LANGUAGES, "Languages Spoof")
        
        # Navigate to the target page
        await tab.go_to("https://open.spotify.com/", timeout=60)
        
        # Wait for page to load
        await asyncio.sleep(3)
        
        # Test if languages spoofing worked with more detailed check
        js_test = """
        (() => {
            const result = {
                languages: navigator.languages,
                language: navigator.language,
                //userAgent: navigator.userAgent,
                webdriver: navigator.webdriver
            };
            
            // Check property descriptors
            result.languagesDescriptor = Object.getOwnPropertyDescriptor(Navigator.prototype, 'languages');
            result.languageDescriptor = Object.getOwnPropertyDescriptor(Navigator.prototype, 'language');
            
            // Check if properties are directly on the navigator object
            result.hasOwnLanguages = navigator.hasOwnProperty('languages');
            result.hasOwnLanguage = navigator.hasOwnProperty('language');
            
            // Check if languages is an array and has values
            result.isArray = Array.isArray(result.languages);
            result.hasValues = result.isArray && result.languages.length > 0;
            result.isSpoofed = window.__languages_spoofed__ || false;
            
            // Try to modify the properties (should fail if properly locked down)
            try {
                const originalLanguages = navigator.languages;
                navigator.languages = ['test'];
                result.canModifyLanguages = navigator.languages.join() !== originalLanguages.join();
                navigator.languages = originalLanguages; // reset
            } catch (e) {
                result.canModifyLanguages = false;
                result.modifyError = e.toString();
            }
            
            return result;
        })();
        """
        
        test_cmd = RuntimeCommands.evaluate(
            expression=js_test,
            return_by_value=True,
            await_promise=True
        )
        
        test_result = await tab._connection_handler.execute_command(test_cmd)
        print("Detailed test result:", test_result)


        js = """
        // Access the hidden report stored by webdriver-clean.js
        var detailedResults = navigator.__wd_check__ || { error: 'No report found' };

        // Also do your basic checks
        var basicResults = {
        webd: navigator.webdriver,
        inNav: ('webdriver' in navigator),
        nav: Navigator.prototype.hasOwnProperty("webdriver"),  // ← COMMA ADDED
        Navi: Object.prototype.hasOwnProperty.call(navigator, "webdriver")  // ← No comma needed on last item
        };

        // Return both
        basic: basicResults
        """

        js_test = RuntimeCommands.evaluate(
                expression=js,
                await_promise=True,
                return_by_value=True
            )

        test = await tab._connection_handler.execute_command(js_test)
        print("Combined results:", test)

        test = await tab._connection_handler.execute_command(js_test)
        print("Detailed test result2:", test)

        
        # Save the result to a file for analysis
        with open('spoof_test_result.txt', 'w') as f:
            f.write(str(test_result))
        
        # Additional verification
        # if (test_result and test_result.result and test_result.result.value):
        #     value = test_result.result.value
        #     print(f"Languages: {value.get('languages', [])}")
        #     print(f"Language: {value.get('language', '')}")
        #     print(f"Is Spoofed: {value.get('isSpoofed', False)}")
        #     print(f"Can Modify: {value.get('canModifyLanguages', True)}")
        #     print(f"Has Values: {value.get('hasValues', False)}")
            
        #     if value.get('hasValues', False) and not value.get('canModifyLanguages', True):
        #         print("SUCCESS: Language spoofing is working correctly!")
        #     else:
        #         print("PARTIAL: Some aspects working but not fully locked down")
        # else:
        #     print("ERROR: Could not get test results.")
            
        await asyncio.sleep(5000)

# Run the async function
asyncio.run(run())