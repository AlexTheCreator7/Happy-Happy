const btnAbrir = document.querySelector("#Abrir");
const btnCerrar = document.querySelector("#Cerrar");

// ===== ANIMACIÓN DE CORAZONES CAYENDO =====
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Ajustar el tamaño del canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Clase para los corazones
class Heart {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.size = Math.random() * 15 + 10;
        this.speedY = Math.random() * 1 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.3;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        
        if (this.y > canvas.height) {
            this.y = -this.size;
            this.x = Math.random() * canvas.width;
        }
        
        if (this.x > canvas.width || this.x < 0) {
            this.speedX = -this.speedX;
        }
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = '#ff6b9d';
        
        ctx.translate(this.x, this.y);
        ctx.beginPath();
        
        // Dibujar corazón
        const topCurveHeight = this.size * 0.3;
        ctx.moveTo(0, topCurveHeight);
        // Curva izquierda superior
        ctx.bezierCurveTo(
            0, 0,
            -this.size / 2, 0,
            -this.size / 2, topCurveHeight
        );
        // Curva izquierda inferior
        ctx.bezierCurveTo(
            -this.size / 2, (topCurveHeight + this.size / 2),
            0, (topCurveHeight + this.size / 2),
            0, this.size
        );
        // Curva derecha inferior
        ctx.bezierCurveTo(
            0, (topCurveHeight + this.size / 2),
            this.size / 2, (topCurveHeight + this.size / 2),
            this.size / 2, topCurveHeight
        );
        // Curva derecha superior
        ctx.bezierCurveTo(
            this.size / 2, 0,
            0, 0,
            0, topCurveHeight
        );
        
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }
}

// Crear array de corazones
const hearts = [];
for (let i = 0; i < 30; i++) {
    hearts.push(new Heart());
}

// Animar corazones
function animateHearts() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    hearts.forEach(heart => {
        heart.update();
        heart.draw();
    });
    
    requestAnimationFrame(animateHearts);
}
animateHearts();

// ===== CONTROL DE MÚSICA =====
const musica = document.getElementById('musicaFondo');
const btnMusica = document.getElementById('toggleMusica');
let musicaActiva = false;

btnMusica.addEventListener('click', () => {
    if (musicaActiva) {
        musica.pause();
        btnMusica.innerHTML = '<i class="bx bx-volume-mute"></i>';
        btnMusica.classList.add('muted');
        musicaActiva = false;
    } else {
        musica.play();
        btnMusica.innerHTML = '<i class="bx bx-volume-full"></i>';
        btnMusica.classList.remove('muted');
        musicaActiva = true;
    }
});

// Intentar reproducir música automáticamente (algunos navegadores lo bloquean)
window.addEventListener('click', () => {
    if (!musicaActiva) {
        musica.play().then(() => {
            musicaActiva = true;
            btnMusica.innerHTML = '<i class="bx bx-volume-full"></i>';
            btnMusica.classList.remove('muted');
        }).catch(err => {
            console.log('Autoplay bloqueado:', err);
        });
    }
}, { once: true });

// ===== FUNCIONALIDAD DE LA CARTA =====

//Abrir Carta
btnAbrir.addEventListener("click", () => {
  const ElementoSuperior = document.querySelector(".superior");
  ElementoSuperior.classList.add("abrir-superior");

  const h1 = document.querySelector("h1");
  const p = document.querySelector("p");
  h1.style.transform = "translateY(-120px)";
  p.style.transform = "translateY(-120px)";
  h1.style.transition = "transform 0.65s ease-in-out";
  p.style.transition = "transform 0.65s ease-in-out";

  const IconoCorazon = document.querySelector(".bx");
  IconoCorazon.classList.add("bx-rotada");

  setTimeout(() => {
    ElementoSuperior.style.zIndex = -1;
    const ElementoMensaje = document.querySelector(".mensaje");
    ElementoMensaje.classList.add("abrir-mensaje");
  }, 700);
});

//Cerrar Carta
btnCerrar.addEventListener("click", () => {
  const ElementoSuperior = document.querySelector(".superior");

  const ElementoMensaje = document.querySelector(".mensaje");
  ElementoMensaje.classList.remove("abrir-mensaje");

  setTimeout(() => {
    const h1 = document.querySelector("h1");
    const p = document.querySelector("p");
    h1.style.transform = "translateY(0px)";
    p.style.transform = "translateY(0px)";

    ElementoSuperior.style.zIndex = 0;
    ElementoSuperior.classList.remove("abrir-superior");

    const IconoCorazon = document.querySelector(".bx");
    IconoCorazon.classList.remove("bx-rotada");
  }, 700);
});

// Con click en la carta
const contenedor = document.querySelector("#AbrirContenedor");
// Abrir carta al hacer click en el contenedor
contenedor.addEventListener("click", () => {
  const ElementoSuperior = document.querySelector(".superior");
  ElementoSuperior.classList.add("abrir-superior");

  const h1 = document.querySelector("h1");
  const p = document.querySelector("p");
  h1.style.transform = "translateY(-120px)";
  p.style.transform = "translateY(-120px)";
  h1.style.transition = "transform 0.65s ease-in-out";
  p.style.transition = "transform 0.65s ease-in-out";

  const IconoCorazon = document.querySelector(".bx");
  IconoCorazon.classList.add("bx-rotada");

  setTimeout(() => {
    ElementoSuperior.style.zIndex = -1;
    const ElementoMensaje = document.querySelector(".mensaje");
    ElementoMensaje.classList.add("abrir-mensaje");
  }, 700);
});
