# 4. User Guide

## What you need

- An AI that can write code, such as Claude, ChatGPT, or Gemini
- A photo at a 4:5 ratio and your CV as a PDF
- A text editor, such as Visual Studio Code
- A Vercel account and [Node.js](https://nodejs.org) for publishing

## Steps

1. **Complete your [personal data](02-your-data.md).**
2. **Send the [main prompt](01-main-prompt.md) and your data** in one conversation. Answer the AI's questions if there are any. If the reply is cut off, send: "Continue from the last part without repeating."
3. **Save the files.** An AI with folder access creates them directly. Otherwise, create a folder and copy each code block into a file with the same name.
4. **Add your photo and CV** as `photo.jpg` and `cv.pdf`.
5. **Add the font.** Download [Public Sans](https://cdn.jsdelivr.net/npm/@fontsource-variable/public-sans/files/public-sans-latin-wght-normal.woff2), save it in `font/`, and match the file name in `font/font.css`. Without this file, the website uses the device's default font.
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
- [ ] The Download CV button opens the right file
- [ ] All links work
- [ ] The layout is tidy on a computer and a phone
- [ ] No passwords or private data are in the folder

## Common problems

| Problem | Solution |
|---|---|
| The page is empty | Open the browser console (F12), copy the error message, and send it to the AI |
| The design differs from the example | Name the part that differs and ask the AI to follow the related specification number |
| The font or an image is missing | Check the file and folder names. Files from other sites are blocked by the security settings |
| Changes do not appear | Press Ctrl+F5 to reload the page |

## Limitations

Results vary between AI tools even with the same prompt. This prompt is designed to produce a structure, style, and set of functions similar to the [example](https://falish-portfolio.vercel.app), not an identical copy.
