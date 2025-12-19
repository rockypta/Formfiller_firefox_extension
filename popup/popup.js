document.addEventListener('DOMContentLoaded', () => {
    const jsonInput = document.getElementById('json-input');
    const fillButton = document.getElementById('fill-form');
    const statusMessage = document.getElementById('status-message');

    console.log('Popup script loaded. Found fillButton:', fillButton);

    fillButton.addEventListener('click', async () => {
        console.log('Fill Form button clicked.');
        statusMessage.textContent = '';
        let data;

        try {
            data = JSON.parse(jsonInput.value);
        } catch (error) {
            statusMessage.textContent = 'Error: Invalid JSON format.' + error.toString();
            return;
        }

        if (!data || !Array.isArray(data.requests)) {
            statusMessage.textContent = 'Error: JSON must have a "requests" array.';
            return;
        }

        try {
            const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
            
            await browser.scripting.executeScript({
                target: { tabId: tab.id, allFrames: true },
                files: ['/content_scripts/filler.js'],
            });

            const response = await browser.tabs.sendMessage(tab.id, {
                requests: data.requests
            });

            console.log('Popup: Received response from content script:', response);

            if (response && response.status) {
                console.log('Popup: Displaying success status.');
                statusMessage.style.color = '#28a745'; // Green for success
                statusMessage.textContent = response.status;
            } else {
                console.log('Popup: Displaying error status (no valid response).');
                statusMessage.style.color = '#dc3545'; // Red for error
                statusMessage.textContent = 'Error: Could not find any matching elements. Check your selectors.';
            }
            
            setTimeout(() => {
                statusMessage.textContent = '';
            }, 5000);


        } catch (error) {
            console.error('Error during script injection or execution:', error);
            statusMessage.textContent = `Error: ${error.message}`;
        }
    });
});
