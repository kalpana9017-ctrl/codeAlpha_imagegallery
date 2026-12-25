const items = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const filterButtons = document.querySelectorAll(".filters button");

let visibleItems = [...items];
let currentIndex = 0;


items.forEach(item => {
    item.addEventListener("click", () => {
        currentIndex = visibleItems.indexOf(item);
        showImage();
        lightbox.style.display = "flex";
    });
});


function showImage() {
    const img = visibleItems[currentIndex].querySelector("img");

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
}

document.getElementById("next").addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= visibleItems.length) {
        currentIndex = 0;
    }

    showImage();
});

document.getElementById("prev").addEventListener("click", () => {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleItems.length - 1;
    }

    showImage();
});


document.getElementById("close").addEventListener("click", () => {
    lightbox.style.display = "none";
});


lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        lightbox.style.display = "none";
    }
});


filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        items.forEach(item => {
            if (
                category === "all" ||
                item.dataset.category === category
            ) {
                item.style.display = "";
            } else {
                item.style.display = "none";
            }
        });

        visibleItems = [...items].filter(item => {
            return item.style.display !== "none";
        });
    });
});


document.addEventListener("keydown", event => {
    if (lightbox.style.display === "flex") {

        if (event.key === "ArrowRight") {
            document.getElementById("next").click();
        }

        if (event.key === "ArrowLeft") {
            document.getElementById("prev").click();
        }

        if (event.key === "Escape") {
            lightbox.style.display = "none";
        }
    }
});
