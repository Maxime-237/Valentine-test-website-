/* HAMBURGER*/
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const pageContent = document.querySelector(".page-content");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("open");
    // pageContent.classList.toggle("blur");
    // document.body.classList.toggle("no-scroll");
})
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        hamburger.classList.remove("open");
    });
});

/* MUSIC EFFET */
const btn = document.getElementById("openLetter");
const letter = document.getElementById("letter");
const music = document.getElementById("bgMusic");
btn.addEventListener("click", () => {
    letter.style.transform = "scaleY(1)";
    music.play();
    
});

function stopBackgroundMusic() {
    if (!music.paused) {
        music.pause();
        music.currentTime = 0;
    }
}

/* SLIDES */
const slidesContainer = document.querySelector(".slides");
const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const dotsContainer = document.querySelector(".dots");

let currentIndex = 0;
let interval;

//creation des dots
slides.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.addEventListener("click", () => {
        goToSlide(index);
    });
    dotsContainer.appendChild(dot);
});
const dots = document.querySelectorAll(".dots span");

function updateSlider() {
    slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    dots.forEach(dot => dot.classList.remove("active"));
    dots[currentIndex].classList.add("active");
}


function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
}

function goToSlide(index) {
    currentIndex = index;
    updateSlider();
    resetInterval();
}

nextBtn.addEventListener("click", () => {
    nextSlide();
    resetInterval();
});
prevBtn.addEventListener("click", () => {
    prevSlide();
    resetInterval;
});

function startSlider() {
    interval = setInterval(nextSlide, 3000);
}

function resetInterval() {
    clearInterval(interval)
    startSlider();
}

updateSlider()
startSlider();

// SWIPE TACTILE MOBILE
let startX = 0;

slidesContainer.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
});

slidesContainer.addEventListener("touchend", e => {
    let endX = e.changedTouches[o].clientX;
    let diff = startX - endX;

    if (diff > 50) nextSlide();
    if (diff < -50) prevSlide();
})
/* COEURS FLOTTANT */

setInterval(() => {
    const heart = document.createElement("div");
    heart.innerHTML = "💖";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = "20px";
    heart.style.animation = "floatUp 4s linear";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
}, 800);

const style = document.createElement("style");
style.innerHTML = `
    @keyframes floatUp {
      from {transform: translateY(0); opacity: 1;}
      to { transform: translateY(-100vh); opacity: 0;}
    }`;
document.head.appendChild(style);

// LETTRE 3D
const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openEnvelope");

openBtn.addEventListener("click", () => {
    envelope.classList.toggle("open");
});

// GALLERIE INTERACTIVE

const gallerieItems = document.querySelectorAll(".item");

gallerieItems.forEach(item => {
    item.addEventListener("click", () => {
        const media = item.querySelector("img, video");
        const src = media.getAttribute("src");

        const overlay = document.createElement("div");
        overlay.classList.add("lightbox");

        if (media.tagName === "IMG") {
            overlay.innerHTML = `<img src="${src}">`
        } else {
            overlay.innerHTML = `<video src="${src}" controls autoplay></video>`;
            stopBackgroundMusic();
            
        }
        document.body.appendChild(overlay);
        overlay.addEventListener("click", () => {
            overlay.remove();
        });
    });
})



/* MESSAGE SECRET*/

const secretBtn = document.getElementById("secretBtn");
const secretInput = document.getElementById("secretInput");
const secretMessage = document.getElementById("secretMessage");
const lock = document.getElementById("look");
const light = document.querySelector(".magic-light");

secretBtn.addEventListener("click", () => {
    if (secretInput.value.toLowerCase() === "besty") {
        //animation cadenas
        lock.textContent = "🔓";
        lock.classList.add("show");

        //lumiere
        light.classList.add("show");

        //message 
        setTimeout(() => {
            secretMessage.classList.add("show");
        }, 500);

        //pluie d'etoiles
        createStars();

        //petit son doux 
        
    } else {
        alert("hmmm... Ce n'est pas notre mot secret 😏");
    }
});

function createStars() {
    for (let i = 0; i < 30; i++) {
        let star = document.createElement("div");
        star.classList.add("star")
        star.innerHTML = "⭐";
        star.style.left = Math.random() * 100 + "vw";
        star.style.animationDuration = (2 + Math.random() * 3) + "s";
        document.body.appendChild(star);

        setTimeout(() => {
            star.remove();
        }, 3000);
        
    }
}


//IFRAME MAP

const plane = document.querySelector(".plane");
const line = document.querySelector(".flight-line");
const flightSection = document.querySelector(".flight-map");

let flightPlayed = false;

window.addEventListener("scroll", () => {

    const rect = flightSection.getBoundingClientRect();

    if(rect.top < window.innerHeight && !flightPlayed){

        flightPlayed = true;

        // Afficher avion
        plane.style.opacity = "1";

        // Animation ligne
        line.style.transition = "2s ease";
        line.style.width = "70%";

        // Animation avion
        plane.style.transition = "2s ease-in-out";
        plane.style.left = "75%";
        plane.style.bottom = "65%";

    }

});

//drive video
const openBt = document.getElementById("openVideo");
const modal = document.getElementById("videoModal");
const closeBtn = document.getElementById("closeVideo");
const iframe = document.getElementById("myVideo");

openBt.addEventListener("click", () => {
    modal.classList.add("show");
});

closeBtn.addEventListener("click", () => {
    modal.classList.remove("show");

    // 🔥 STOP VIDEO
    iframe.src = iframe.src;
});



