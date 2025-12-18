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
          "selector": "<CSS_SELECTOR_FOR_FIELD_1>",
          "value": "<VALUE_FOR_FIELD_1>"
        },
        {
          "selector": "<CSS_SELECTOR_FOR_FIELD_2>",
          "value": "<VALUE_FOR_FIELD_2>"
        }
      ]
    }
    ```

    Replace `<CSS_SELECTOR_FOR_FIELD_*>` with a valid CSS selector for the form element (e.g., `#username`, `input[name="password"]`) and `<VALUE_FOR_FIELD_*>` with the data you want to enter.

5.  Click the "Fill Form" button.
6.  The extension will find the corresponding fields on the page and fill them with your specified values. A status message will indicate how many fields were successfully filled.
# Formfiller_firefox_extension
# Formfiller_firefox_extension
