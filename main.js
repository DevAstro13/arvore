const { app, BrowserWindow } = require('electron') // gets the Electron tools

app.whenReady().then(() => {          // when Electron is ready...
  const janela = new BrowserWindow({  // ...creates a window
    width: 90,                        // width
    height: 100,                      // height
    transparent: true,                // invisible background, like glass
    frame: false,                     // no title bar with close and minimize buttons
    alwaysOnTop: true,                // stays in front of other windows
    resizable: false                  // size cannot be changed
  })
  janela.loadFile('src/views/index.html')       // puts the drawing inside the window
  // janela.webContents.openDevTools({ mode: 'detach' }) // opens the error "detective"
})