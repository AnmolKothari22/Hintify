




chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
   

   if (message.action === "ext_tutorial_link2") {
       
        chrome.tabs.create({ url: message.tut_link, active: false }, (tab) => {
            const requesterTabId = sender.tab.id;
            const problemLink = message.p_Link;
            // listen for result from content2
            chrome.runtime.onMessage.addListener(function handler(msg, sndr) {
                if (msg.action === "tutorialData" && sndr.tab.id === tab.id) {
                    // forward scraped data to original content1.js
                    sendResponse({ received: msg.tut_content });

                    // cleanup
                    chrome.tabs.remove(tab.id); // close tutorial tab
                    chrome.runtime.onMessage.removeListener(handler);
                }
            });

            chrome.scripting.executeScript(
            {
            target: { tabId: tab.id },
            files: ["content2.js"],
           
            }
        );
        });
        return true; 
    }

    if(message.action=="ask_gemini"){
            chrome.storage.local.get("geminiApiKey", async (data) => {
            const apiKey = data.geminiApiKey;
            if (!apiKey) {
                sendResponse({ error: "No API key saved" });
                return;
            }
        try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: message.prom }] }]
            })
          }
        );

        const data = await res.json();
        sendResponse({ reply: data , stat:"ok" });
      } catch (err) {
        sendResponse({ error: err.toString(),stat:"error" });
      }
    });
    return true; // keep channel open for async
  

    }

   
    return true;
});











/*

git remote add origin https://github.com/AnmolKothari22/Hintify.git


*/



