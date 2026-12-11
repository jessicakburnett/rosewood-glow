# Rosewood Glow

A cozy theme for Claude Code in soft rose, plum and candlelit gold, easy on the eyes in light and dark mode. It follows the app's own light or dark setting.

| Light mode | Dark mode |
|---|---|
| ![Rosewood Glow in light mode: rose bubbles and a lilac reply card over a blush, lilac and gold sky](images/light-mode.png) | ![Rosewood Glow in dark mode: rose plum bubbles and a plum reply card over a plum-to-gold sunset](images/dark-mode.png) |

*Mock-ups drawn in the theme's own colors, not screenshots of the app.*

## What it changes

- **A sky behind the chat:** a blush, lilac and gold gradient in light mode, and a plum-to-gold sunset in dark mode, seen through frosted-glass panels.
- **Your messages:** rounded rose bubbles with a dusty-pink edge and a faint golden halo.
- **Replies:** soft lilac cards by day and plum cards by night, each with a lavender edge.
- **Headings and tool rows:** candlelit gold.
- **Code blocks:** Horizon Bright in light mode and Rosé Pine in dark mode.

## Palette

![The Rosewood Glow palette: ten color cards, each with its name, hex value and where it's used](images/palette.png)

<details>
<summary>Hex values as a table</summary>

| Name | Color | Used for |
|---|---|---|
| Dusty rose | `#b0577f` | Links, buttons, your bubble edge |
| Soft plum | `#7d5aa6` | Highlights, reply edges |
| Candlelit gold | `#c08a2e` | Headings, tool rows, the halo |
| Rose bubble | `#f7dbe6` | The page in light mode |
| Petal | `#f5e0e7` | Your messages in light mode |
| Lilac card | `#ebe1f4` | Replies in light mode |
| Deep plum | `#1f1720` | The page in dark mode |
| Rose plum | `#4a2a45` | Your messages in dark mode |
| Plum card | `#2a1f30` | Replies in dark mode |
| Blush linen | `#f3e6e8` | Text in dark mode |

</details>

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install rosewood-glow --marketplace jessicakburnett/rosewood-glow
```

Answer `y` to add the marketplace, then press Enter to install it for your user (every project), or pick another scope.

From a shell:

```bash
claude plugin install rosewood-glow --marketplace jessicakburnett/rosewood-glow
```

In the Claude desktop app, where `/plugin` doesn't run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `jessicakburnett/rosewood-glow`, then **Add plugin**.

## Where it shows

The full look (the sky, bubbles and cards) draws in the Claude desktop and mobile apps. A terminal session gets the colors where the terminal supports them.

## License

[MIT](LICENSE)
