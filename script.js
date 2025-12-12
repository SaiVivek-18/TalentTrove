const artists = [
    {
        name: "Aarav Sharma",
        portfolio: [
            "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
            "https://images.pexels.com/photos/301920/pexels-photo-301920.jpeg",
            "https://images.pexels.com/photos/1939485/pexels-photo-1939485.jpeg"
        ]
    },
    {
        name: "Sophia Patel",
        portfolio: [
            "https://images.pexels.com/photos/459225/pexels-photo-459225.jpeg",
            "https://images.pexels.com/photos/462353/pexels-photo-462353.jpeg",
            "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg"
        ]
    },
    {
        name: "Daniel Lee",
        portfolio: [
            "https://images.pexels.com/photos/977642/pexels-photo-977642.jpeg",
            "https://images.pexels.com/photos/2832041/pexels-photo-2832041.jpeg",
            "https://images.pexels.com/photos/1556713/pexels-photo-1556713.jpeg"
        ]
    }
];

// ---------------- MODAL FUNCTIONS ----------------

function openModal(index) {
    const modal = document.getElementById("portfolioModal");
    const name = document.getElementById("artistName");
    const images = document.getElementById("portfolioImages");

    name.textContent = artists[index].name;
    images.innerHTML = "";

    artists[index].portfolio.forEach(img => {
        const imageTag = document.createElement("img");
        imageTag.src = img;
        images.appendChild(imageTag);
    });

    modal.style.display = "flex";
}

function closeModal() {
    document.getElementById("portfolioModal").style.display = "none";
}

// ---------------- SEARCH FUNCTION ----------------

document.getElementById("search").addEventListener("keyup", function () {
    let value = this.value.toLowerCase();
    let cards = document.querySelectorAll(".artist-card");

    cards.forEach(card => {
        let name = card.querySelector("h3").textContent.toLowerCase();
        card.style.display = name.includes(value) ? "block" : "none";
    });
});
