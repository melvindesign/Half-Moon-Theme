# Xaden

Un thème sombre pour Visual Studio Code. C'est [Dracula](https://draculatheme.com) poussé
vers le noir : mêmes couleurs de syntaxe, mais des fonds noirs profonds (`#000000` →
`#0D0D0D`) pour un contraste plus marqué et une interface qui s'efface au profit du code.

## Aperçu

> _Ajoutez ici une capture d'écran (`images/screenshot.png`) une fois le thème installé._

## Installation

### Depuis les sources (développement)

1. Clonez ce dépôt.
2. Créez un lien symbolique vers le dossier des extensions VS Code :

   ```bash
   ln -s "$(pwd)" ~/.vscode/extensions/melvin.xaden-1.0.0
   ```

3. Rechargez VS Code (`Cmd/Ctrl+Shift+P` → **Developer: Reload Window**).
4. Sélectionnez le thème : `Cmd/Ctrl+K Cmd/Ctrl+T` → **Xaden**.

### Empaqueter un `.vsix`

```bash
npm install -g @vscode/vsce
vsce package
```

Puis dans VS Code : **Extensions → ... → Install from VSIX...**

## Palette

Xaden garde la palette de syntaxe de Dracula et ne retravaille que les fonds de l'interface :

| Élément                    | Couleur   |
| -------------------------- | --------- |
| Fond de l'éditeur          | `#0D0D0D` |
| Barre latérale / panneaux  | `#0A0A0A` |
| Barre d'activité / statut  | `#000000` |
| Onglet actif               | `#141414` |
| Ligne surlignée            | `#1A1A1A` |

Les couleurs de syntaxe (rose `#FF79C6`, cyan `#8BE9FD`, vert `#50FA7B`, violet `#BD93F9`,
jaune `#F1FA8C`, orange `#FFB86C`) sont celles de Dracula.

## Crédits

Ce thème est un dérivé de **[Dracula](https://github.com/dracula/visual-studio-code)** par
Zeno Rocha et ses contributeurs, sous licence MIT. Un immense merci à eux : Xaden n'existerait
pas sans leur travail. La palette de syntaxe leur revient entièrement ; Xaden se limite à
assombrir les fonds de l'interface.

## Licence

[MIT](LICENSE) © 2026 Melvin Ensellem. Inclut des portions de Dracula, © 2016 Dracula Theme
(MIT), voir [LICENSE](LICENSE).
