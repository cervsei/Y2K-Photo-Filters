document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));


    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        card.addEventListener("click", () => {

            const popup = document.createElement("div");
            popup.classList.add("popup-overlay");


            const title = card.querySelector("h3").innerText;
            const text = card.querySelector("p").innerText;
            const imgSrc = card.querySelector("img").src;

            popup.innerHTML = `
            <div class="popup">
                <h2>${title}</h2>
                <p>${text}</p>
                <img src="${imgSrc}" alt="">
            </div>
        `;

            document.body.appendChild(popup);

            popup.addEventListener("click", (e) => {
                if (!e.target.closest(".popup")) {
                    popup.remove();
                }
            });
        });
    });

    const searchInput = document.getElementById("searchInput");
    const searchcards = document.querySelectorAll(".card");

    searchInput.addEventListener("input", () => {
        const value = searchInput.value.toLowerCase();

        searchcards.forEach(card => {
            const title = card.querySelector("h3").innerText.toLowerCase();
            const text = card.querySelector("p").innerText.toLowerCase();

            if (title.includes(value) || text.includes(value)) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }
        });
    });

    const logo = document.querySelector(".logo");

    logo.addEventListener("click", (event) => {
        event.preventDefault();

        alert("Retro Photo Editor!");
    });



    const mainTitle = document.querySelector(".title h1");
    const descriptionText = document.querySelector(".title p");

    mainTitle.style.cursor = "pointer";

    mainTitle.addEventListener("click", () => {
        if (descriptionText.style.display === "none") {
            descriptionText.style.display = "block";
        } else {
            descriptionText.style.display = "none";
        }
    });



    const footer = document.querySelector("footer");

    footer.addEventListener("mouseenter", () => {
        footer.style.background = "#c2c2c292";
        footer.style.color = "#fff";
        footer.style.transition = "0.3s";
    });

    footer.addEventListener("mouseleave", () => {
        footer.style.background = "";
        footer.style.color = "";
    });
});