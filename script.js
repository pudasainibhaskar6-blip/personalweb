const password = "V@sk@r123#"; // <-- Set your password here

function checkPassword() {
    const input = document.getElementById("passwordInput").value;
    if(input === password) {
        document.getElementById("passwordScreen").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
        revealSections();
    } else {
        document.getElementById("errorMsg").innerText = "Wrong password! Try again.";
    }
}

function submitForm(event) {
    event.preventDefault();
    document.getElementById("formMsg").innerText = "Thank you! Your message has been sent.";
    document.getElementById("contactForm").reset();
}

// Fade-in on scroll
function revealSections() {
    const sections = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });

    sections.forEach(section => observer.observe(section));
}
