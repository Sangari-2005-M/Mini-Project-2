

function goToProducts() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}


const sections = document.querySelectorAll(
    ".hero, .pure-section, .products, .glow, .power, .routine"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }

    });

}, {
    threshold: 0.1
});

sections.forEach((section) => {
    observer.observe(section);
});



document.querySelectorAll(".product-card").forEach((card) => {

    card.addEventListener("mouseenter", () => {
        card.style.cursor = "pointer";
    });

});
