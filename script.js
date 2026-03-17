const marioGames = [
    {
        year: 1985,
        title: "Super Mario Bros.",
        platform: "Nintendo Entertainment System (NES)",
        description: "El juego que lo inició todo. Revolucionó los juegos de plataformas con su desplazamiento lateral suave y definió la industria de los videojuegos para siempre."
    },
    {
        year: 1988,
        title: "Super Mario Bros. 3",
        platform: "Nintendo Entertainment System (NES)",
        description: "Introdujo un mapa mundial, mini-juegos e icónicos trajes como el Mario Mapache, estableciendo un nuevo estándar para el diseño de niveles."
    },
    {
        year: 1990,
        title: "Super Mario World",
        platform: "Super Nintendo (SNES)",
        description: "El debut en 16 bits. Introdujo a Yoshi como el fiel compañero dinosaurio de Mario y presentó gráficos vibrantes con una jugabilidad más profunda."
    },
    {
        year: 1996,
        title: "Super Mario 64",
        platform: "Nintendo 64 (N64)",
        description: "El salto a las 3D. Un hito histórico que definió cómo los juegos en tres dimensiones deberían controlarse y explorarse con su innovadora cámara y libertad de movimiento."
    },
    {
        year: 2002,
        title: "Super Mario Sunshine",
        platform: "Nintendo GameCube",
        description: "Llevó a Mario a la Isla Delfino, introduciendo el dispositivo F.L.U.D.D. (A.C.U.A.C.) que añadió mecánicas de agua únicas a la fórmula de plataformas 3D."
    },
    {
        year: 2007,
        title: "Super Mario Galaxy",
        platform: "Nintendo Wii",
        description: "Desafió la gravedad llevando a Mario al espacio. Su diseño de niveles esféricos y la recolección de Trozos de Estrella crearon una experiencia mágica."
    },
    {
        year: 2013,
        title: "Super Mario 3D World",
        platform: "Wii U",
        description: "Combinó la jugabilidad clásica de los juegos 2D con entornos 3D, introduciendo el traje de Gato y un excelente modo multijugador para 4 personas."
    },
    {
        year: 2017,
        title: "Super Mario Odyssey",
        platform: "Nintendo Switch",
        description: "Un gran retorno a los entornos abiertos de 'sandbox'. Introdujo a Cappy, permitiendo a Mario capturar y controlar enemigos, animales e incluso objetos."
    },
    {
        year: 2023,
        title: "Super Mario Bros. Wonder",
        platform: "Nintendo Switch",
        description: "Una revitalización de la fórmula 2D con las Flores Maravilla que cambian completamente las reglas del nivel de formas sorprendentes y psicodélicas, además del nuevo poder del Elefante."
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const timelineContainer = document.getElementById('timeline');

    // Generate timeline items
    marioGames.forEach((game, index) => {
        // Determine if left or right alignment
        const alignment = index % 2 === 0 ? 'left' : 'right';
        
        const timelineItem = document.createElement('div');
        timelineItem.className = `timeline-item ${alignment}`;
        
        timelineItem.innerHTML = `
            <div class="content">
                <div class="year">${game.year}</div>
                <h2>${game.title}</h2>
                <p>${game.description}</p>
                <div class="platform"><i class="fas fa-gamepad"></i> ${game.platform}</div>
            </div>
        `;
        
        timelineContainer.appendChild(timelineItem);
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                // Optional: stop observing once animated
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all timeline items
    document.querySelectorAll('.timeline-item').forEach(item => {
        observer.observe(item);
    });
});
