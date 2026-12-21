const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {

    reveals.forEach(function(element) {

        let windowHeight = window.innerHeight;

        let elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();