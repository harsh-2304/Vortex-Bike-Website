// 1. Navbar Logic
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn?.querySelector("i");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    const isOpen = navLinks.classList.contains("open");
    menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
  });
}

// 2. Cookie Popup Logic (Fixed "Got It")
const cookiePopup = document.getElementById('cookie-popup');
const acceptCookie = document.getElementById('accept-cookie');

window.addEventListener('DOMContentLoaded', () => {
  if (!localStorage.getItem('cookieAccepted')) {
    cookiePopup.classList.remove('hidden');
    cookiePopup.style.display = 'flex';
  }
});

if (acceptCookie) {
  acceptCookie.addEventListener('click', () => {
    cookiePopup.style.display = 'none';
    localStorage.setItem('cookieAccepted', 'true');
  });
}

// Sirf Swiper ka part update kar raha hoon bina layout chede
const swiper = new Swiper('.swiper', {
  slidesPerView: "auto",      // Aapka layout jaisa hai waisa hi rahega
  spaceBetween: 30,          // Slides ke beech ka gap
  loop: true,                // Infinite chalta rahega
  centeredSlides: true,      // Active slide center mein rahegi
  
  // 1. Mouse se slide karne ke liye (Drag feature)
  grabCursor: true,           
  
  // 2. Keyboard Arrows (Left/Right) se slide karne ke liye
  keyboard: {
    enabled: true,
    onlyInViewport: true,    // Jab screen slider par ho tabhi arrow kaam karein
  },

  // Extra Smoothness ke liye
  speed: 600,
  mousewheel: {
    forceToAxis: true,       // Mouse wheel se bhi thoda support de dega
  },
});

// 4. Guest Protection Logic
window.addEventListener('load', () => {
    const isAuthPage = window.location.pathname.includes("auth.html");
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

    if (!isLoggedIn && !isAuthPage) {
        setTimeout(() => {
            if (confirm("Bhai, VORTEX Garage ka full access chahiye? Login/Signup kar lo! 😉")) {
                window.location.href = "auth.html";
            } else {
                setInterval(() => {
                    if (localStorage.getItem("isLoggedIn") !== "true") {
                        alert("Access Restricted! Please Login to continue.");
                        window.location.href = "auth.html";
                    }
                }, 15000);
            }
        }, 10000);
    }
});

// 5. Scroll Reveal
const sr = ScrollReveal({
  distance: '60px',
  duration: 1500,
  delay: 400,
  reset: false
});

sr.reveal('header h1', { origin: 'left' });
sr.reveal('header p', { origin: 'left', delay: 600 });
sr.reveal('header img', { origin: 'right', delay: 800 });
sr.reveal('.swiper', { origin: 'bottom', delay: 400 });

