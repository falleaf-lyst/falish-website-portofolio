# 3. Extension Prompts

Use these prompts once the base website is complete. Send one prompt per change so the result is easy to check. If you start a new conversation, attach the related website files.

## Change the accent color

```text
Change the accent color to [color code]. Adjust --accent and --accent-soft for light and dark mode. Keep text contrast at 4.5:1 or higher. Do not change other colors, the layout, or the text.
```

## Match the background to your field

```text
Replace the candlestick background with an SVG motif that suits the field of [field]. It must be calm, fixed on screen, fade upward, and not affect readability. Propose three ideas first and wait for my choice.
```

## Add another language

```text
Add [language] to the website. Create a new content file with the same structure, order, and id values as content-en.js, add its interface text to ui.js, and add its button next to ID and EN. Do not translate names of people, institutions, or official titles.
```

## Add a new section

```text
Add a [section name] section after [section name]. Data to show: [list of data]. Use the existing components and spacing. Add it to the navigation, both content files, and ui.js as well.
```

## Update from a new CV

```text
My CV has been updated and is attached. Compare it with content-id.js and content-en.js and list:
1. Information that differs
2. Information missing from the website
3. Information on the website that is no longer in the CV
4. Skill levels to raise or lower, with the evidence. Roles that have not started do not count

Suggest a change for each difference. Do not edit any file until I approve. After approval, update both languages and the CV files.
```

## Shorten the text

```text
Shorten the text in content-id.js and content-en.js without removing facts, figures, names, or field terms. Example of the problem: "[quote]". Show the text before and after. Do not change the design.
```

## Check quality

```text
Check this website at 1366px and 390px, in light and dark mode. In both languages, test every tab, filter, matrix, menu, CV download, and button with a mouse and a keyboard. Report each problem with its cause, then fix it without changing parts that already work.
```

## Check security

```text
Review this project before it is published. Look for passwords, tokens, and personal data. Make sure no inline script or style breaks the Content Security Policy. Create a .gitignore for files that must not be uploaded and explain why.
```
