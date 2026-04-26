/*================ MOBILE MENU TOGGLE ================*/
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let navLinks = document.querySelectorAll('header nav a');
let sections = document.querySelectorAll('section');
let header = document.querySelector('header');

menuIcon.onclick = () => {
    
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
};

navLinks.forEach(link => {
    link.onclick = () => {
        navLinks.forEach(nav => nav.classList.remove('active'));
        link.classList.add('active');

        menuIcon.classList.remove('fa-xmark');
        navbar.classList.remove('active');
    };
});

window.onscroll = () => {
    let top = window.scrollY;

    sections.forEach(sec => {
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
            });

            document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
        }
    });

    header.classList.toggle('sticky', window.scrollY > 100);

    /* AUTO CLOSE MENU WHEN SCROLL */
    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
};

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
};

/*================ IMAGE POPUP ================*/
function openModal(img) {
    let modal = document.getElementById("imageModal");
    let modalImg = document.getElementById("popupImg");

    modal.style.display = "block";
    modalImg.src = img.src;
}

document.querySelector(".close").onclick = function () {
    document.getElementById("imageModal").style.display = "none";
};


const popup = document.getElementById("imagePopup");
const popupImg = document.getElementById("popupImg");
const images = document.querySelectorAll(".project-images img");
const closeBtn = document.querySelector(".close-btn");

images.forEach(img => {
    img.addEventListener("click", () => {
        popup.style.display = "flex";
        popupImg.src = img.src;
    });
});

/*================ CLOSE POPUP EVENT ================*/
closeBtn.onclick = () => {
    popup.style.display = "none";
};

/*================ OUTSIDE CLICK CLOSE POPUP ================*/
window.onclick = (e) => {
    if (e.target == popup) {
        popup.style.display = "none";
    }
};

/*================ SCROLL REVEAL ================*/
ScrollReveal({
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .about-content, .projects-box, .contact-form', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });

