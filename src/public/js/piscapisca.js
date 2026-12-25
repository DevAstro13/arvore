const folha = document.getElementById('folha') // gets the sheet (canvas)
const lapis = folha.getContext('2d')           // gets the pencil

// draws a triangle: top, height and half of the width
function triangulo(topo, altura, metade) {
  lapis.beginPath()                          // starts a new drawing
  lapis.moveTo(150, topo)                    // top point
  lapis.lineTo(150 - metade, topo + altura)  // left corner
  lapis.lineTo(150 + metade, topo + altura)  // right corner
  lapis.fill()                               // paints the inside
}

// [x, y] position of each little light
const luzes = [[150,100],[130,150],[175,160],[115,220],[165,215],[195,240],[100,300],[150,285],[205,305]]
const cores = ['red', 'gold', 'deepskyblue']
let vez = 0 // used to switch the colors

function desenhar() {
  lapis.clearRect(0, 0, 300, 400)   // erases the sheet (leaves it transparent)

  lapis.fillStyle = 'saddlebrown'   // brown marker
  lapis.fillRect(130, 320, 40, 50)  // trunk

  lapis.fillStyle = 'green'         // green marker
  triangulo(50, 120, 70)            // top part
  triangulo(110, 130, 95)           // middle
  triangulo(180, 145, 120)          // bottom

  for (let i = 0; i < luzes.length; i++) {             // for each light...
    lapis.fillStyle = cores[(i + vez) % cores.length]  // picks a color
    lapis.beginPath()
    lapis.arc(luzes[i][0], luzes[i][1], 7, 0, Math.PI * 2) // little ball
    lapis.fill()
  }

  lapis.fillStyle = 'gold'
  lapis.font = '40px sans-serif'
  lapis.textAlign = 'center'
  lapis.fillText('★', 150, 60)      // star on top

  vez++                             // next time, change the colors
}

desenhar()
setInterval(desenhar, 500)          // redraws every half second: blink!

// press Esc to close
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') window.close() })