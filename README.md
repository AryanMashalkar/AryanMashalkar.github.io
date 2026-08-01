# aryanmashalkar.github.io

My portfolio, as an interactive terminal.

**Live:** https://aryanmashalkar.github.io

```
$ whoami
$ projects
$ open quorum
$ contact
```

Type `help` for everything it responds to. `Tab` completes, `↑` walks history.
Prefer to just read? Hit **plain view** (or type `plain`) for a normal page with
the same content.

## Stack

Nothing. No framework, no build step, no dependencies — three files and a
canvas. It loads in one round trip and will still work in ten years.

| file | what it is |
| :-- | :-- |
| `index.html` | markup for the terminal and the plain view |
| `styles.css` | theming, CRT/scanline treatment, responsive layout |
| `main.js` | the shell: command registry, history, tab-completion, boot, data rain |

## Editing it

Everything is data. Open `main.js` and edit the objects at the top:

- `LINKS` — email, GitHub, LinkedIn, X, resume
- `ME` — name, tagline, education, blurb
- `SKILLS` — the `skills` command
- `PROJECTS` — drives `projects`, `open <id>`, and the plain view

Adding a command is one call:

```js
cmd("blog", "what I've written", () => {
  print(`<span class="c-accent">nothing yet</span>`);
});
```

## Notes

- Respects `prefers-reduced-motion` — the boot animation, scanlines and
  background canvas all switch off.
- Themes: `theme dark|amber|matrix|paper`. `paper` is a light, high-contrast
  mode.
- The plain view exists on purpose. A terminal is a fun front door, but nobody
  should have to play a game to read a resume.

MIT
