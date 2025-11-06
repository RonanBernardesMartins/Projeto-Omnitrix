const aliens = [
    { 
        name: "Quatro Braços", 
        icon: "images/four-arms.png", 
        fullImage: "images/full-body/four-arms.png",
        transformVideo: "videos/four-arms.mp4"
    },
    { 
        name: "Chama",
        icon: "images/heatblast.png", 
        fullImage: "images/full-body/heatblast.png", 
        transformVideo: "videos/Chama.mp4"
    },
    { 
        name: "Massa Cinzenta", 
        icon: "images/MassaPose.png",
        fullImage: "images/full-body/MassaPose.png",
        transformVideo: "videos/Massa.mp4"
    }
];
let currentAlienIndex = 0;
let isFirstClick = true;
let isTransitioning = false;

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

const transformVideo = document.getElementById("transformVideo");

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

document.addEventListener('DOMContentLoaded', loadAlienSlides);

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

innerDial.addEventListener('animationend', () => {
    innerDial.classList.remove('glow-effect');
});


transformButton.addEventListener("click", () => {
    if (isFirstClick || isTransitioning) return;
    const selectedAlien = aliens[currentAlienIndex];

    transformedAlienImg.src = selectedAlien.fullImage;
    transformedAlienImg.style.display = 'none';

    transformVideo.src = selectedAlien.transformVideo;
    transformVideo.style.display = 'block';

    transformOverlay.style.display = 'flex';
    
    transformVideo.play(); 

    flashEffect.classList.add('active');
});

closeOverlayButton.addEventListener("click", () => {
    transformOverlay.style.display = 'none';
    
    transformVideo.pause();
    transformVideo.currentTime = 0;

    transformVideo.style.display = 'none';
    transformedAlienImg.style.display = 'none';
});

flashEffect.addEventListener('animationend', () => {
    flashEffect.classList.remove('active');
});

transformVideo.addEventListener('ended', () => {
    transformVideo.style.display = 'none';
    
    transformedAlienImg.style.display = 'block';
});