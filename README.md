# Palette Forge 🎨

A clean, interactive color palette generator that creates harmonious color schemes using common color theory rules. Click any color to copy its hex code, lock colors you like, and export as CSS variables or SVG swatches.

## ✨ Features

- **6 harmony modes** — Random, Analogous, Complementary, Triadic, Monochromatic, Tetradic
- **Adjustable size** — 3 to 8 colors per palette
- **Lock colors** — Lock individual colors to preserve them while regenerating the rest
- **Click to copy** — Click any color swatch to copy its hex code
- **Export as CSS** — Copy all colors as `:root` CSS variables
- **Export as SVG** — Copy a ready-to-use SVG swatch
- **Keyboard shortcut** — Press `Space` to generate a new palette
- **Responsive** — Works on desktop and mobile

## 🚀 Usage

Open `index.html` in any modern browser — no build tools, no dependencies.

```
open index.html
```

Or serve locally with any HTTP server:

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

Then visit `http://localhost:8000`.

## 🎯 How It Works

1. Select a **harmony mode** from the dropdown (try *Analogous* for subtle gradients or *Complementary* for high contrast)
2. Choose how many **colors** you want in the palette
3. Click **Generate** (or press `Space`) to get a new palette
4. Click the **🔓/🔒** button on any color to lock it — it stays when you regenerate
5. Click any swatch to **copy** its hex code to your clipboard
6. Use **CSS Export** to get `:root { --color-1: #...; }` variables
7. Use **SVG Export** to get a standalone `<svg>` swatch

## 🏗️ Project Structure

```
color-palette-generator/
├── index.html        # Main page
├── src/
│   ├── style.css     # Styles and layout
│   └── palette.js    # Color logic and interaction
└── .gitignore
```

## 🧪 Color Theory

| Mode | Description |
|------|-------------|
| **Random** | Fully random hues, saturation, lightness |
| **Analogous** | Colors adjacent on the color wheel — smooth, harmonious |
| **Complementary** | Colors opposite on the wheel — high contrast |
| **Triadic** | Three evenly spaced hues — vibrant and balanced |
| **Monochromatic** | Variations of a single hue — elegant and cohesive |
| **Tetradic** | Four evenly spaced hues — rich and complex |

## 📄 License

MIT