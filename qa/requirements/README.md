# Requirements inbox

Drop the client's requirement documents here:

- **Markdown / plain text** (`.md`, `.txt`) — read directly.
- **Word** (`.docx`) — converted automatically to `_converted/<name>.md` by
  `/analyze-requirements` (or manually: `npm run docs:convert`). Embedded images are extracted too.

Tips
- One document per feature/epic gives the cleanest traceability, but large single specs work too.
- Keep the original file names; when a client sends a new version, replace the file and re-run
  `/analyze-requirements <file>` — the analysis is regenerated and drift flows downstream.
- This folder is the **source of truth**; agents never modify these files.
- An example is provided in `_examples/` — delete it for real projects.
