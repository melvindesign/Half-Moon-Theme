# Half-Moon — Guide (Markdown example)

A **light** and *dark* theme for VS&nbsp;Code, with automatic switching based on the system.

## Installation

1. Open the command palette
2. Search for `Preferences: Color Theme`
3. Select **Dark Moon** or **Light Moon**

> 💡 Tip: enable `window.autoDetectColorScheme` to switch
> automatically between the two variants.

### Inline code and code block

Use `workbench.colorTheme` to set the default theme.

```ts
const theme = "Light Moon";
console.log(`Active theme: ${theme}`);
```

### Links and references

- Repository: [half-moon-theme](https://github.com/melvindesign/half-moon-theme)
- Palette: see [`legend.md`](legend.md)

---

| Variant    | Background | Accent    |
| ---------- | ---------- | --------- |
| Dark Moon  | `#0A0A0C`  | `#F76B15` |
| Light Moon | `#FFFFFF`  | `#F76B15` |
