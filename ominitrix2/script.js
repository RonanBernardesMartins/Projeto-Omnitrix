// --- 1. Configuração dos Aliens ---
// CORREÇÃO: A lista foi atualizada para o formato correto.
// O script agora precisa de 'name', 'icon', e 'fullImage'.
const aliens = [
    { 
        name: "Quatro Braços", // Nome para o Alt Text (opcional)
        icon: "images/four-arms.png", // <-- Era 'image', agora é 'icon'
        fullImage: "images/full-body/four-arms.png",// <-- Imagem para transformação
        transformVideo: "videos/four-arms.mp4"
    },
    { 
        name: "Chama",
        icon: "images/heatblast.png", // <-- Era 'image', agora é 'icon'
        fullImage: "images/full-body/heatblast.png", // <-- Imagem para transformação
        transformVideo: "videos/Chama.mp4"
    },
    { 
        name: "Massa Cinzenta", // (Adivinhei o nome pela imagem 'MassaPose')
        icon: "images/MassaPose.png", // <-- Era 'image', agora é 'icon'
        fullImage: "images/full-body/MassaPose.png", // <-- Imagem para transformação
        transformVideo: "videos/Massa.mp4"
    }
    // Adicione mais aliens aqui...
    // { 
    //     name: "Besta",
    //     icon: "images/besta.png",
    //     fullImage: "images/full-body/besta-full.png"
    // }
];
let currentAlienIndex = 0;
let isFirstClick = true;
let isTransitioning = false;

// --- 3. Pegar os Elementos do HTML ---
const omnitrixCore = document.getElementById("omnitrixCore");
const innerDial = document.getElementById("innerDial");
const hourglass = document.getElementById("hourglass");
const alienCoreDisplay = document.getElementById("alienCoreDisplay");
const alienSlides = document.getElementById("alienSlides");
const omnitrixSound = document.getElementById("omnitrixSound"); 

const transformButton = document.getElementById("transformButton");
const transformOverlay = document.getElementById("transformOverlay");
const transformedAlienImg = document.getElementById("transformedAlienImg");
const closeOverlayButton = document.getElementById("closeOverlayButton");
const flashEffect = document.getElementById("flashEffect");

// NOVO: Pegar o elemento de vídeo
const transformVideo = document.getElementById("transformVideo");

// --- 4. Função para carregar os slides (com clone) ---
function loadAlienSlides() {
    alienSlides.innerHTML = ''; 
    aliens.forEach(alien => {
        const slideItem = document.createElement('div');
        slideItem.classList.add('alien-slide-item');
        slideItem.innerHTML = `<img src="${alien.icon}" alt="${alien.name}">`;
        alienSlides.appendChild(slideItem);
    });
    const firstSlideClone = alienSlides.children[0].cloneNode(true);
    alienSlides.appendChild(firstSlideClone);
    alienSlides.style.width = `${(aliens.length + 1) * 100}%`;
}

// --- 5. Chamar a função para carregar os aliens ---
document.addEventListener('DOMContentLoaded', loadAlienSlides);

// --- 6. Função de CLIQUE NO OMNITRIX (Trocar Alien) ---
omnitrixCore.addEventListener("click", () => {
    if (isTransitioning) return;
    if (isFirstClick) {
        innerDial.classList.add("active");
        hourglass.style.display = 'none';
        alienCoreDisplay.style.display = 'flex'; 
        isFirstClick = false;
        return; 
    }
    isTransitioning = true; 
    innerDial.classList.add('glow-effect');
    omnitrixSound.currentTime = 0;
    omnitrixSound.play();
    currentAlienIndex++;
    alienSlides.style.transform = `translateX(${-currentAlienIndex * 100}%)`;
});

// --- 7. OUVINTE (transitionend) - para o SLIDE ---
alienSlides.addEventListener('transitionend', () => {
    if (currentAlienIndex === aliens.length) {
        alienSlides.style.transition = 'none';
        currentAlienIndex = 0;
        alienSlides.style.transform = 'translateX(0%)';
        setTimeout(() => {
            alienSlides.style.transition = 'transform 0.3s ease-in-out';
        }, 10); 
    }
    isTransitioning = false; 
});

// --- 8. OUVINTE (animationend) - para o BRILHO ---
innerDial.addEventListener('animationend', () => {
    innerDial.classList.remove('glow-effect');
});


// --- 9. NOVO: CLIQUE NO BOTÃO DE TRANSFORMAR (LÓGICA ATUALIZADA) ---
transformButton.addEventListener("click", () => {
    if (isFirstClick || isTransitioning) return;
    const selectedAlien = aliens[currentAlienIndex];

    // 1. Prepara a imagem final (mas deixa escondida)
    transformedAlienImg.src = selectedAlien.fullImage;
    transformedAlienImg.style.display = 'none';

    // 2. Prepara o vídeo e o exibe
    transformVideo.src = selectedAlien.transformVideo;
    transformVideo.style.display = 'block';

    // 3. Mostra o overlay
    transformOverlay.style.display = 'flex';
    
    // 4. Toca o som e o vídeo
    transformVideo.play(); // O vídeo está 'muted' no HTML, então isso funciona

    // 5. Dispara o efeito de flash
    flashEffect.classList.add('active');
});

// --- 10. NOVO: CLIQUE NO BOTÃO DE FECHAR (LÓGICA ATUALIZADA) ---
closeOverlayButton.addEventListener("click", () => {
    transformOverlay.style.display = 'none';
    
    // Para todos os sons e vídeos
    transformVideo.pause();
    transformVideo.currentTime = 0;

    // Esconde os dois elementos
    transformVideo.style.display = 'none';
    transformedAlienImg.style.display = 'none';
});

// --- 11. OUVINTE (animationend) - para o FLASH ---
flashEffect.addEventListener('animationend', () => {
    flashEffect.classList.remove('active');
});

// --- 12. NOVO: OUVINTE MÁGICO (quando o VÍDEO TERMINA) ---
transformVideo.addEventListener('ended', () => {
    // 1. Esconde o vídeo
    transformVideo.style.display = 'none';
    
    // 2. Mostra a imagem final
    transformedAlienImg.style.display = 'block';
});