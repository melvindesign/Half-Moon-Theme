# Color legend — Light Moon

Open the files in this folder with the **Light Moon** theme active
(`Preferences: Color Theme` → *Light Moon*) to see the palette in action.

## Reference palette (syntax)

| Color   | Hex       | Colors…                                                  | Where to see it                  |
| ------- | --------- | -------------------------------------------------------- | -------------------------------- |
| Black   | `#202020` | Base text, variables, punctuation, brackets              | Everywhere                       |
| Gray    | `#646464` | Comments, docstrings                                     | `python.py`, `main.go`           |
| Red     | `#CE2C31` | Errors, deletions, regexp delimiters                     | `typescript.ts` (regexp)         |
| Blue    | `#00749E` | Types, classes, interfaces, links, keys                  | `typescript.ts`, `main.go`       |
| Green   | `#218358` | Functions, inserted values, HTML/CSS attributes          | `index.html`, `styles.scss`      |
| Orange  | `#CC4E00` | Parameters, generics, modified values                    | `typescript.ts`, `python.py`     |
| Yellow  | `#AB6400` | Strings, regexp                                          | Everywhere (strings)             |
| Purple  | `#8145B5` | Constants, `this`/`self`, Markdown headings              | `python.py`, `guide.md`          |
| Pink    | `#C2298A` | Keywords, HTML tags, `storage`, escapes                  | `index.html`, `typescript.ts`    |

## Example files

| File                   | What it highlights                                        |
| ---------------------- | --------------------------------------------------------- |
| `typescript.ts`        | Types, generics, decorators, template strings, regexp     |
| `python.py`            | Comments, docstrings, decorators, f-strings               |
| `main.go`              | Types, `struct`, constants, keywords                      |
| `index.html`           | Tags, attributes, values                                  |
| `styles.scss`          | Selectors, properties, `&`, attribute selectors           |
| `config.json`          | Keys, strings, numbers, booleans, `null`                  |
| `docker-compose.yaml`  | Keys, values, `&` anchors, `*` aliases, dates             |
| `deploy.sh`            | `$VAR` variables, strings, functions                      |
| `guide.md`             | Headings, **bold**, *italic*, links, code blocks          |

> Tip: open two windows side by side, one in **Dark Moon** and one in
> **Light Moon**, to compare both variants on the same file.
