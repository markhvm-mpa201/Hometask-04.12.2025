
let cards = JSON.parse(localStorage.getItem("cards")) || [];

const cardsContainer = document.getElementById("cards");


function renderCartCards() {
    cardsContainer.innerHTML = "";

    const cartItems = cards.filter(item => item.cart && !item.deleted);

    cartItems.forEach(item => {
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
                <button type="button" class="btn btn-dark btn-remove"><i class="fa-solid fa-trash-can"></i> Remove</button>
            </div>
        `;

        const removeButton = cardEl.querySelector(".btn-remove");
        removeButton.addEventListener("click", () => {
            localStorage.setItem("cards", JSON.stringify(cards));
        });

        cardsContainer.appendChild(cardEl);
    });

    if (cartItems.length === 0) {
        cardsContainer.innerHTML = `<p class="text-light">Cart is empty</p>`;
    }
}

renderCartCards();
