// script.js
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('star-container');
    const bgMusic = document.getElementById('bg-music');

    function createStar() {
        const starWrap = document.createElement('div');
        starWrap.className = 'star-whisper';

        // Posición aleatoria (evitando los bordes extremos)
        const x = Math.random() * 80 + 10; 
        const y = Math.random() * 60 + 10;
        starWrap.style.left = `${x}%`;
        starWrap.style.top = `${y}%`;

        // Elegir frase al azar del CONFIG
        const frase = CONFIG.frases[Math.floor(Math.random() * CONFIG.frases.length)];

        starWrap.innerHTML = `
            <div class="star-point"></div>
            <div class="star-text">${frase}</div>
        `;

        container.appendChild(starWrap);

        // Limpiar el DOM después de que termine la animación
        setTimeout(() => {
            starWrap.remove();
        }, 6500);
    }

    // El "Latido": Lanza una estrella cada 3 segundos
    // Esto crea el traslape perfecto ya que la vida de la estrella es de 6s
    setInterval(createStar, 3000);

    // Iniciar música al primer toque
    document.addEventListener('click', () => {
        if (bgMusic.paused) bgMusic.play();
    }, { once: true });
});