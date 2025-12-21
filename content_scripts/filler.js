(() => {
    // Ensure the script only runs once per frame
    if (window.hasRun) {
        return;
    }
    window.hasRun = true;

    console.log('Form Filler script injected and running in frame:', window.location.href);

    browser.runtime.onMessage.addListener(async (message, sender, sendResponse) => {
        if (message.requests && Array.isArray(message.requests)) {
            let interactedCount = 0;
            let totalCount = message.requests.length;
            let foundSomething = false;

            for (const request of message.requests) {
                const element = document.querySelector(request.selector);
                if (!element) {
                    continue;
                }

                foundSomething = true;
                const type = request.type || "update";

                if (type === "update") {
                    if ('value' in element) {
                        element.value = request.value;
                    } else if (element.isContentEditable) {
                        element.textContent = request.value;
                    }

                    element.dispatchEvent(new Event('input', { bubbles: true }));
                    element.dispatchEvent(new Event('change', { bubbles: true }));
                    interactedCount++;
                } else if (type === "send") {
                    element.click();
                    interactedCount++;
                } else if (type === "wait"){
                    await new Promise(resolve => setTimeout(resolve, value));
                    interactedCount++;
                }
            }

            sendResponse({ status: `Processed ${interactedCount} of ${totalCount} requests in this frame.` });
        }
        // Return true to indicate that we might send a response asynchronously.
        // This is important for keeping the message channel open.
        return true;
    });
})();
