# 🎄 Mascot Tree 

A tiny 2D Christmas tree that sits on your desktop and blinks on top of your other windows. Built with Electron and JavaScript.

## ✨ Features

- Tree, trunk, star and lights drawn with Canvas
- Lights change color every half second
- Transparent window with no borders
- Always stays on top of other windows
- Press `Esc` to close it (click the tree first)

## 🛠️ Built with

- [Electron](https://www.electronjs.org/)
- JavaScript
- HTML Canvas
- CSS

## 🚀 How to run

You need [Node.js](https://nodejs.org/) installed.

```bash
git clone https://github.com/DevAstro13/arvore.git
cd arvore
npm install
npx electron .
```

## 📁 Project structure

```
├── src
│   ├── public
│   │   ├── css/style.css      # styles
│   │   └── js/piscapisca.js   # drawing and blinking lights
│   └── views/index.html       # page with the canvas
├── main.js                    # creates the Electron window
└── package.json
```

## 🧠 How the code works

The variable names are in Portuguese: `folha` means sheet, `lapis` means pencil, `luzes` means lights, `cores` means colors, `vez` means turn and `janela` means window.

### `piscapisca.js`: the drawing

The canvas is like a sheet of paper, and `getContext('2d')` is the pencil.

1. **`triangulo()`** draws a filled triangle from its top, height and half width.
2. **`luzes` and `cores`** store the position of each light and the three colors.
3. **`desenhar()`** clears the canvas, then draws the trunk, three triangles, the lights and the star.
4. **Blinking:** `(i + vez) % cores.length` picks a color. `vez` grows on every redraw, so the colors rotate.
5. **`setInterval(desenhar, 500)`** redraws the tree every half second.
6. **`keydown`** closes the window when you press `Esc`.

### `main.js`: the window

This file builds the frame that holds the drawing.

- `app.whenReady()` waits until Electron is ready.
- `new BrowserWindow()` creates the window.
- `width` and `height` set its size.
- `transparent: true` makes the background invisible.
- `frame: false` removes the title bar and its buttons.
- `alwaysOnTop: true` keeps the tree in front of other windows.
- `resizable: false` prevents resizing.
- `loadFile()` loads the HTML page into the window.

## 📄 License

See the [LICENSE](LICENSE) file.

## 👤 Author

Made by [DevAstro13](https://github.com/DevAstro13). Merry Christmas! 🎅