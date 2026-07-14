# Légende des couleurs — Light Moon

Ouvrez les fichiers de ce dossier avec le thème **Light Moon** actif
(`Preferences: Color Theme` → *Light Moon*) pour voir la palette en action.

## Palette de référence (syntaxe)

| Couleur    | Hex       | Colore…                                                     | Où le voir                       |
| ---------- | --------- | ---------------------------------------------------------- | -------------------------------- |
| Noir       | `#202020` | Texte de base, variables, ponctuation, brackets            | Partout                          |
| Gris       | `#646464` | Commentaires, docstrings                                   | `python.py`, `main.go`           |
| Rouge      | `#CE2C31` | Erreurs, suppressions, délimiteurs de regexp               | `typescript.ts` (regexp)         |
| Bleu       | `#00749E` | Types, classes, interfaces, liens, clés                    | `typescript.ts`, `main.go`       |
| Vert       | `#218358` | Fonctions, valeurs insérées, attributs HTML/CSS            | `index.html`, `styles.scss`      |
| Orange     | `#CC4E00` | Paramètres, génériques, valeurs modifiées                  | `typescript.ts`, `python.py`     |
| Jaune      | `#AB6400` | Chaînes de caractères, regexp                              | Partout (chaînes)                |
| Violet     | `#8145B5` | Constantes, `this`/`self`, titres Markdown                 | `python.py`, `guide.md`          |
| Rose       | `#C2298A` | Mots-clés, balises HTML, `storage`, échappements           | `index.html`, `typescript.ts`    |

## Fichiers d'exemple

| Fichier                | Ce qu'il met en valeur                                    |
| ---------------------- | --------------------------------------------------------- |
| `typescript.ts`        | Types, génériques, décorateurs, template strings, regexp  |
| `python.py`            | Commentaires, docstrings, décorateurs, f-strings          |
| `main.go`              | Types, `struct`, constantes, mots-clés                    |
| `index.html`           | Balises, attributs, valeurs                               |
| `styles.scss`          | Sélecteurs, propriétés, `&`, sélecteurs d'attribut        |
| `config.json`          | Clés, chaînes, nombres, booléens, `null`                  |
| `docker-compose.yaml`  | Clés, valeurs, ancres `&`, alias `*`, dates               |
| `deploy.sh`            | Variables `$VAR`, chaînes, fonctions                      |
| `guide.md`             | Titres, **gras**, *italique*, liens, blocs de code        |

> Astuce : ouvrez deux fenêtres côte à côte, une en **Dark Moon** et une en
> **Light Moon**, pour comparer les deux variantes sur le même fichier.
