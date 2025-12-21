# Form Filler Firefox Extension

This Firefox extension allows you to automatically fill web forms using a JSON configuration.

## How to Install

1.  Clone or download this repository to your local machine.
2.  Open Firefox and navigate to `about:debugging`.
3.  Click on "This Firefox" in the sidebar.
4.  Click the "Load Temporary Add-on..." button.
5.  Navigate to the directory where you saved the extension files and select the `manifest.json` file.

The extension icon will now appear in your Firefox toolbar.

## How to Use

1.  Navigate to a web page with a form you want to fill.
2.  Click the Form Filler extension icon in your toolbar.
3.  A popup will appear with a text area.
4.  Paste your JSON configuration into the text area. The JSON must follow this structure:

    ```json
    {
      "requests": [
        {
          "type" : "selector"
          "selector": "<CSS_SELECTOR_FOR_FIELD>",
          "value": "<VALUE_FOR_FIELD>"
        },
        {
          "type": "send",
          "selector": "<CSS_SELECTOR_FOR_FIELD>",
        }
        {
          "type": "wait",
          "value": "<VALUE_FOR_MILI_SECONDS_TO_WAIT>"
        }
      ]
    }
    ```

5.  The extension will find the corresponding fields on the page and fill them with your specified values. A status message will indicate how many fields were successfully filled.
