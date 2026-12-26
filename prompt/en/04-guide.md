# 4. User Guide

## What you need

- An AI that can write code, such as Claude, ChatGPT, or Gemini
- A photo at a 4:5 ratio and your CV as a PDF, in one or two languages
- A text editor, such as Visual Studio Code
- A Vercel account and [Node.js](https://nodejs.org) for publishing

## Steps

1. **Complete your [personal data](02-your-data.md).**
2. **Copy the [main prompt](01-main-prompt.md)** with the copy icon on its block, paste it into a new conversation, then replace the last line with your data. If the message box is too small, save the prompt as a `.txt` file, upload it, and send: "Follow this file."
3. **Save the files.** An AI with folder access creates them directly. Otherwise, create a folder and copy each code block into a file with the same name. If the reply is cut off, send: "Continue from the last part without repeating."
4. **Add your photo and CV** as `photo.jpg`, `cv-id.pdf`, and `cv-en.pdf`.
5. **Add the font** if the AI has not downloaded it. Save the [first file](https://cdn.jsdelivr.net/npm/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2) and the [second file](https://cdn.jsdelivr.net/npm/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-ext-wght-normal.woff2) in `font/` without renaming them.
6. **Check it on your computer.** Open a terminal in the project folder, run this command, then open http://localhost:8000.

   ```bash
   python -m http.server 8000
   ```

7. **Publish.** The first command signs you in and the second publishes the site.

   ```bash
   npx vercel login
   npx vercel --prod
   ```

8. **Develop it further** with the [extension prompts](03-extension-prompts.md).

## Before publishing

- [ ] Names, dates, and figures match your CV
- [ ] The AI has not added any information
- [ ] Every skill level matches evidence you have
- [ ] You have read the text in both languages and the translation is right
- [ ] Each Download CV option opens the right file
- [ ] All links work
- [ ] The layout is tidy on a computer and a phone
- [ ] No passwords or private data are in the folder

## Common problems

| Problem | Solution |
|---|---|
| The page is empty | Open the browser console (F12), copy the error message, and send it to the AI |
| The design differs from the example | Ask the AI to copy `style.css` from section 5 again and match the class names with section 6 |
| Some text does not change language | Name the text and ask the AI to add it to `ui.js` or both content files |
| The font or an image is missing | Check the file and folder names. Files from other sites are blocked by the security settings |
| Changes do not appear | Press Ctrl+F5 to reload the page |

## Sharing the website

Add `?lang=en` to the end of the address to open the English version directly, or `?lang=id` for the Indonesian version.

## Limitations

This prompt contains the styles and page skeleton of the [example](https://falish-portfolio.vercel.app), so the design is meant to look the same. The AI writes the JavaScript, so behavior can differ slightly between tools. Use the best model available to you because the prompt is long.
