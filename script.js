const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

//MOBILE MENU

menuBtn.addEventListener("click",function () {
    navbar .classList.toggle("active");

    menuBtn.textContent =
        navbar .classList.contains("active") ? "X" : "="
});

//CLOSE MENU WHEN LINK IS CLICKED

document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", function() {
        navbar .classList.remove("active");
        menuBtn.textContent = "=";
    })
})

//CONTACT FORM
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name =
    document.getElementById("name").value.trim();
        const email =
    document.getElementById("email").value.trim();
        const service = document.getElementById("service").value;
        const message =
    document.getElementById("message").value.trim();
     
        if (!name || !email || !service || !message) {
            alert("please complete all fields.");
            return;
        }
        const companyEmail = "info@dajealtechnologies.com";
        const subject = encodeURIComponent(
            "New website Inquiry - " + service
        );

        const body = encodeURIComponent(
            "name: " + name +
            "\nEmail: " + email +
            "\nService: " + service +
            "\n\nMessage:\n" + message
       );

       window.location.href =
          "mailto:" + companyEmail +
          "?subject=" + subject +
          "&body=" + body;
});

//FOOTER YEAR

document.querySelector(".copyrigh").innerHTML =
    "@" + new Date().getFullYear() +
    "DAJEAL TECHNOLOGIES. All Rights Reserved.";