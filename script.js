// Mobile Navigation
const btn_menu = document.getElementById('menu');
const btn_close = document.getElementById('close');
const navigation = document.getElementById('navigation');
const navOverlay = document.getElementById('nav-overlay');
const navLinks = document.querySelectorAll('.navigation .link, .navigation .dropdown-item');

function openNav() {
    navigation.classList.add('active');
    navOverlay.classList.add('visible');
    document.body.classList.add('no-scroll');
}

function closeNav() {
    navigation.classList.remove('active');
    navOverlay.classList.remove('visible');
    if (!document.querySelector('.modal-overlay.visible')) {
        document.body.classList.remove('no-scroll');
    }
}

btn_menu.addEventListener('click', openNav);
btn_close.addEventListener('click', closeNav);
navOverlay.addEventListener('click', closeNav);

// Close nav when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        if (!e.target.classList.contains('dropdown-toggle')) {
            closeNav();
        }
    });
});

// Mobile Dropdown Accordion
const mobileDropdownToggle = document.querySelector('.navigation .dropdown-toggle');
if (mobileDropdownToggle) {
    mobileDropdownToggle.addEventListener('click', (e) => {
        e.preventDefault();
        if (window.innerWidth <= 780) {
            const dropdown = mobileDropdownToggle.closest('.dropdown');
            dropdown.classList.toggle('open');
        }
    });
}

// Active nav link on scroll
const sections = document.querySelectorAll("section[id]");
const navLi = document.querySelectorAll(".navigation a");

function navHighlighter() {
    let scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        let sectionId = current.getAttribute("id");

        const correspondingLink = document.querySelector(".navigation a[href*=" + sectionId + "]");

        if (correspondingLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelectorAll('.navigation .link, .navigation .dropdown-item').forEach(l => l.classList.remove('active'));
                correspondingLink.classList.add("active");

                // Also highlight 'More' if an item inside it is active
                const dropdownItem = correspondingLink.closest('.dropdown-menu');
                if (dropdownItem) {
                    dropdownItem.previousElementSibling.classList.add('active');
                }

            }
        }
    });
}

window.addEventListener("scroll", navHighlighter);


// Hide header on scroll down, show on scroll up

/*
let lastScrollTop = 0;
const header = document.getElementById('header');
window.addEventListener("scroll", function () {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop && scrollTop > header.offsetHeight) {
        // Downscroll
        header.style.top = "-90px";
    } else {
        // Upscroll
        header.style.top = "0";
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For Mobile or negative scrolling
}, false);

*/

// Scroll Animations (Fade In)
const scrollElements = document.querySelectorAll(".fade-in");

const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
        elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
};

const displayScrollElement = (element) => {
    element.classList.add("visible");
};

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el, 1.25)) {
            displayScrollElement(el);
        }
    })
}

window.addEventListener("scroll", () => {
    handleScrollAnimation();
});

// Initial check on page load
handleScrollAnimation();

// Back to top button
const backToTopButton = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add("visible");
    } else {
        backToTopButton.classList.remove("visible");
    }
});

// Modal Logic
const mainContent = document.getElementById('main-content');
const modalTriggers = document.querySelectorAll('.modal-trigger');
const modals = document.querySelectorAll('.modal-overlay');
const modalSwitches = document.querySelectorAll('.switch-modal');

function showModal(modal) {
    modal.classList.add('visible');
    mainContent.classList.add('blurred');
    document.body.classList.add('no-scroll');
}

function hideModal(modal) {
    modal.classList.remove('visible');
    if (!document.querySelector('.modal-overlay.visible')) {
        mainContent.classList.remove('blurred');
        if (!navigation.classList.contains('active')) {
            document.body.classList.remove('no-scroll');
        }
    }
}

// Login/Signup specific buttons (Header)
const loginBtnHeader = document.querySelector('.controls .btn-promo');
const signupBtnHeader = document.querySelector('.controls .btn-signup');


loginBtnHeader.addEventListener('click', (e) => {
    e.preventDefault();
    showModal(document.getElementById('login-modal'));
});
signupBtnHeader.addEventListener('click', (e) => {
    e.preventDefault();
    showModal(document.getElementById('signup-modal'));
});

// Mobile navigation login/signup buttons
document.querySelector('.mobile-nav-login').addEventListener('click', (e) => {
    e.preventDefault();
    closeNav();
    showModal(document.getElementById('login-modal'));
});
document.querySelector('.mobile-nav-signup').addEventListener('click', (e) => {
    e.preventDefault();
    closeNav();
    showModal(document.getElementById('signup-modal'));
});


// Generic modal triggers
modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const modalId = trigger.getAttribute('data-modal');
        const modal = document.getElementById(modalId);
        if (modal) {
            showModal(modal);
        }
    });
});

// Close modals
modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('modal-close')) {
            hideModal(modal);
        }
    });
});

// Switch between login/signup
modalSwitches.forEach(switcher => {
    switcher.addEventListener('click', (e) => {
        e.preventDefault();
        const currentModalId = switcher.getAttribute('data-current');
        const targetModalId = switcher.getAttribute('data-target');
        hideModal(document.getElementById(currentModalId));
        showModal(document.getElementById(targetModalId));
    });
});

// Floating Icons animation initialization
const iconsContainer = document.querySelector('.home .floating-icons');
if (iconsContainer) {
    const icons = ['bx-football', 'bxs-trophy', 'bx-shield-alt-2'];
    for (let i = 0; i < 15; i++) {
        const icon = document.createElement('i');
        icon.className = 'bx ' + icons[Math.floor(Math.random() * icons.length)];
        icon.style.left = Math.random() * 100 + 'vw';
        icon.style.fontSize = Math.random() * 50 + 20 + 'px';
        icon.style.animationDuration = Math.random() * 15 + 10 + 's';
        icon.style.animationDelay = Math.random() * 5 + 's';
        iconsContainer.appendChild(icon);
    }
}

// Typing Animation
const titleEl = document.querySelector('.home .title');
const fullTitle = titleEl.innerHTML;
titleEl.innerHTML = '';
titleEl.classList.add('typing');
let i = 0;
function typeWriter() {
    if (i < fullTitle.length) {
        // Check if the current part is a tag
        if (fullTitle.charAt(i) === '<') {
            const closingTagIndex = fullTitle.indexOf('>', i);
            titleEl.innerHTML += fullTitle.substring(i, closingTagIndex + 1);
            i = closingTagIndex + 1;
        } else {
            titleEl.innerHTML += fullTitle.charAt(i);
            i++;
        }
        setTimeout(typeWriter, 50);
    } else {
        titleEl.classList.remove('typing');
    }
}
typeWriter();

// Gallery Slider Logic
const galleryGrid = document.querySelector('.gallery-grid');
const prevButton = document.getElementById('prev-slide');
const nextButton = document.getElementById('next-slide');
const galleryItems = document.querySelectorAll('.gallery-item');
let currentSlide = 0;

function updateSliderState() {
    galleryItems.forEach((item, index) => {
        item.classList.toggle('active', index === currentSlide);
    });
}

function scrollToSlide(index) {
    const slide = galleryItems[index];
    if (slide) {
        const scrollLeft = slide.offsetLeft - (galleryGrid.offsetWidth - slide.offsetWidth) / 2;
        galleryGrid.scrollTo({
            left: scrollLeft,
            behavior: 'smooth'
        });
        currentSlide = index;
        updateSliderState();
    }
}

if (galleryGrid) {
    nextButton.addEventListener('click', () => {
        let nextIndex = currentSlide + 1;
        if (nextIndex >= galleryItems.length) {
            nextIndex = 0; // Loop to start
        }
        scrollToSlide(nextIndex);
    });

    prevButton.addEventListener('click', () => {
        let prevIndex = currentSlide - 1;
        if (prevIndex < 0) {
            prevIndex = galleryItems.length - 1; // Loop to end
        }
        scrollToSlide(prevIndex);
    });

    // Set initial state
    updateSliderState();
}

// Fix for unhandled promise rejection on form submission
/*
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        console.log('Form submission prevented.');
    });
}); */

/* pour send.php*/
document.addEventListener('DOMContentLoaded', (event) => {
    const urlParams = new URLSearchParams(window.location.search);
    const status = urlParams.get('status');
    const contactSection = document.getElementById('contact');

    if (status && status.startsWith('contact-')) {
        let message = '';
        let className = '';

        if (status === 'contact-success') {
            message = 'Message envoyé ! Nous vous répondrons dans les meilleurs délais.';
            className = 'alert-success';
        } else if (status === 'contact-error') {
            message = 'Échec de l\'envoi. Veuillez réessayer ou nous contacter par téléphone.';
            className = 'alert-error';
        }

        if (message && contactSection) {
            // Créer et afficher la notification au-dessus du formulaire
            const alertDiv = document.createElement('div');
            alertDiv.className = `form-alert ${className}`;
            alertDiv.textContent = message;
            
            const contactForm = contactSection.querySelector('.contact-form');
            if (contactForm) {
                contactForm.parentNode.insertBefore(alertDiv, contactForm);
            }
            
            // Supprimer le message après 5 secondes
            setTimeout(() => {
                alertDiv.remove();
            }, 5000);
            
            // Nettoyer l'URL
            history.replaceState(null, '', window.location.pathname + window.location.hash);
        }
    }
});

// Vous devrez ajouter un style CSS de base pour .form-alert, .alert-success et .alert-error
// Par exemple dans style.css :
// .form-alert { padding: 10px; margin-bottom: 20px; border-radius: 5px; text-align: center; }
// .alert-success { background-color: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
// .alert-error { background-color: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }