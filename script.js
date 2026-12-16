// ==============================
// PAKIMA254 PRINTERS
// WEBSITE INTERACTIONS
// ==============================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


// CLOSE MENU AFTER CLICKING A LINK

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// WHATSAPP CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !phone || !service) {
        alert("Please complete all required fields.");
        return;
    }

    const whatsappMessage =
        `Hello Pakima254 Printers!

My name is ${name}.

Phone Number: ${phone}

Service Required: ${service}

Project Details: ${message || "I would like more information about this service."}

I would like to make an enquiry. Thank you.`;

    const whatsappURL =
        `https://wa.me/254740148477?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

});


// END OF SCRIPT