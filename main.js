class Card {
    constructor(name, price, publisher, cart = false, wishlist = false, deleted = false){
        this.name = name; 
        this.price = price;
        this.publisher = publisher;
        this.cart = cart;
        this.wishlist = wishlist;
        this.deleted = deleted;
    }
}

let cards = JSON.parse(localStorage.getItem("cards")) || Array.from({ length: 100 }, (_, i) => 
    new Card(
        `Meme ${i + 1}`,
        Math.floor(Math.random() * 1000) + 1,
        `Author ${i + 1}`
    )
);

const cardsContainer = document.getElementById("cards");

function getRandomUniqueItems(arr, count) {
    const available = arr.filter(item => !item.deleted);
    const shuffled = available.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}


function saveCards() {
    localStorage.setItem("cards", JSON.stringify(cards));
}

function renderCards() {
    cardsContainer.innerHTML = "";
    const itemsToShow = getRandomUniqueItems(cards, 12);

    itemsToShow.forEach(item => {
        const cardEl = document.createElement("div");
        cardEl.className = "card m-2";
        cardEl.innerHTML = `
            <img src="https://media.tenor.com/x8v1oNUOmg4AAAAM/rickroll-roll.gif" class="card-img-top" alt="${item.name}">
            <div class="card-body">
                <h5 class="card-title">${item.name}</h5>
                <p class="card-text">Some description for ${item.name}</p>
            </div>
            <ul class="list-group list-group-flush">
                <li class="list-group-item">Price: ${item.price}</li>
                <li class="list-group-item">Publisher: ${item.publisher}</li>
            </ul>
            <div class="card-body">
                <button type="button" class="btn btn-success btn-cart"><i class="fa-solid fa-cart-plus"></i></button>
                <button type="button" class="btn btn-danger btn-wishlist"><i class="fa-solid fa-heart"></i></button>
                <button type="button" class="btn btn-dark btn-delete"><i class="fa-solid fa-trash-can"></i></button>
            </div>
        `;

        const deleteButton = cardEl.querySelector(".btn-delete");
        deleteButton.addEventListener("click", () => {
            item.deleted = true;
            saveCards();
            renderCards();
        });

        const cartButton = cardEl.querySelector(".btn-cart");
        if (item.cart) cartButton.classList.add("active");
        cartButton.addEventListener("click", () => {
            item.cart = !item.cart;
            cartButton.classList.toggle("active");
            saveCards();
        });

        const wishlistButton = cardEl.querySelector(".btn-wishlist");
        if (item.wishlist) wishlistButton.classList.add("active");
        wishlistButton.addEventListener("click", () => {
            item.wishlist = !item.wishlist;
            wishlistButton.classList.toggle("active");
            saveCards();
        });

        cardsContainer.appendChild(cardEl);
    });
}

renderCards();

const updateButton = document.getElementById("updateCards");

updateButton.addEventListener("click", () => {
    cards.forEach(card => {
        card.cart = false;
        card.wishlist = false;
        card.deleted = false;
    });

    saveCards();

    renderCards();
});