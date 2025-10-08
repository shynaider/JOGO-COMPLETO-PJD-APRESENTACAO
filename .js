// Adicione no início do seu script
const playerCarImg = new Image();
playerCarImg.src = 'carro.png'; // nome do arquivo da imagem

// Altere a função drawCar
function drawCar(car) {
  if (car === player) {
    // Desenha a imagem do carro principal
    ctx.drawImage(playerCarImg, car.x, car.y, car.width, car.height);
  } else {
    // ...código dos carros inimigos...
  }
}
