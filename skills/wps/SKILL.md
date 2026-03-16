---
name: wps
description: Correct way to create or open Word documents in WPS Office on macOS when automating with Peekaboo or exec.
metadata: { "openclaw": { "os": ["darwin"], "emoji": "📄" } }
---

# WPS Office application guide

Use this skill when the user asks to **create a Word document** in WPS, **write content** in WPS 文字 (Writer), or **open WPS** for document editing. It describes how to create a real Word-style document in WPS instead of creating an .md file and trying to open it in WPS.

## Critical: Word document vs opening a file

- **User wants a “Word document” or “word 文档”**: They mean a document **created and edited in WPS 文字 (Writer)** (e.g. .docx or WPS native format). You must use WPS’s **New** flow inside the app, not create an .md file and pass it to WPS.
- If you create an **.md file** and run `open -a "WPS Office" path/to/file.md`, WPS will show a dialog **“请选择打开文件的方式”** (Choose how to open the file) and list WPS 文字 / 表格 / 演示 / PDF. The file is not opened as a normal editable Word document in the expected way; the user task is not completed.

## Correct flow to create a new Word document in WPS

1. **Open WPS Office**  
   e.g. `open -a "WPS Office"` or use bundle id `com.kingsoft.wpsoffice.mac`.

2. **Create a new document from within WPS**
   - On the WPS home screen, click **“新建” (New)** or use **Cmd+N** to create a new document.
   - If the app shows a template/category screen, choose **“文字” (Writer)** / “Blank document” to get a new word document.

3. **Write or paste content** into the new document using Peekaboo (type, paste, etc.) or by generating content and then pasting.

4. **Save** using WPS’s File menu (e.g. File → Save) or shortcut. Save as .docx if the user asked for a Word document.

## If the user already has content (e.g. installation tutorial)

- **Preferred**: Create a **new document in WPS** (steps above), then paste or type the content into WPS 文字.
- **Alternative**: Create a .docx using a CLI tool (e.g. **pandoc**) if installed:  
  `pandoc OpenClaw安装教程.md -o OpenClaw安装教程.docx`  
  Then open the .docx with WPS: `open -a "WPS Office" OpenClaw安装教程.docx`.  
  If pandoc is not installed, do not assume WPS will “open” an .md file as a Word document; use the “new document in WPS” flow instead or suggest installing pandoc for conversion.

## Summary

- For “写一个 word 文档” / “create a Word document”: create the document **inside WPS** (New → 文字), then add content.
- Do not create only an .md file and try to open it in WPS as a substitute for a Word document.
- Use pandoc for .md → .docx only when pandoc is available and the user is fine with that workflow.
