const quotes = [
    { text: "Believe in yourself and all that you are.", author: "Christian D. Larson" },
    { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
    { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
    { text: "Never give up on what you really want.", author: "Anonymous" },
    { text: "Success is the sum of small efforts repeated daily.", author: "Robert Collier" },
    { text: "Every day is a new beginning.", author: "Anonymous" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "Great things never come from comfort zones.", author: "Anonymous" },
    { text: "Your only limit is your mind.", author: "Anonymous" },
    { text: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery" }
];

const quoteText = document.getElementById("quote");
const quoteAuthor = document.getElementById("author");
const newQuoteBtn = document.getElementById("newQuote");
const favoriteBtn = document.getElementById("favoriteBtn");
const shareBtn = document.getElementById("shareBtn");
const favoriteList = document.getElementById("favoriteList");

let favorites = JSON.parse(localStorage.getItem("favoriteQuotes")) || [];
let currentQuote;

function displayQuote(quote) {
    currentQuote = quote;
    quoteText.textContent = quote.text;
    quoteAuthor.textContent = "- " + quote.author;
    updateFavoriteButton();
}

function showDailyQuote() {
    const today = new Date();
    const dateKey = today.getFullYear() + "-" +
        today.getMonth() + "-" + today.getDate();

    let total = 0;

    for (let i = 0; i < dateKey.length; i++) {
        total += dateKey.charCodeAt(i);
    }

    displayQuote(quotes[total % quotes.length]);
}

function generateQuote() {
    let index;

    do {
        index = Math.floor(Math.random() * quotes.length);
    } while (quotes[index] === currentQuote && quotes.length > 1);

    displayQuote(quotes[index]);
}

function updateFavoriteButton() {
    const saved = favorites.some(q => q.text === currentQuote.text);

    favoriteBtn.textContent = saved ? "♥️ Saved" : "♡ Favorite";
}

function displayFavorites() {
    favoriteList.innerHTML = "";

    if (favorites.length === 0) {
        favoriteList.innerHTML = "<p>No favorite quotes yet.</p>";
        return;
    }

    favorites.forEach((quote, index) => {
        const item = document.createElement("div");
        item.className = "favorite-item";

        const text = document.createElement("p");
        text.textContent = '"' + quote.text + '"';

        const author = document.createElement("p");
        author.textContent = "- " + quote.author;

        const remove = document.createElement("button");
        remove.textContent = "Remove";

        remove.onclick = function () {
            favorites.splice(index, 1);
            localStorage.setItem("favoriteQuotes", JSON.stringify(favorites));
            displayFavorites();
            updateFavoriteButton();
        };

        item.appendChild(text);
        item.appendChild(author);
        item.appendChild(remove);

        favoriteList.appendChild(item);
    });
}

function toggleFavorite() {
    const index = favorites.findIndex(q => q.text === currentQuote.text);

    if (index === -1) {
        favorites.push(currentQuote);
    } else {
        favorites.splice(index, 1);
    }

    localStorage.setItem("favoriteQuotes", JSON.stringify(favorites));

    updateFavoriteButton();
    displayFavorites();
}

async function shareQuote() {
    const message = '"' + currentQuote.text + '" - ' + currentQuote.author;

    if (navigator.share) {
        try {
            await navigator.share({
                title: "Daily Inspiration",
                text: message
            });
        } catch (error) {
            if (error.name !== "AbortError") {
                alert("Unable to share the quote.");
            }
        }
    } else {
        try {
            await navigator.clipboard.writeText(message);
            alert("Quote copied! You can now share it.");
        } catch (error) {
            alert("Sharing is not supported in this browser.");
        }
    }
}

newQuoteBtn.addEventListener("click", generateQuote);
favoriteBtn.addEventListener("click", toggleFavorite);
shareBtn.addEventListener("click", shareQuote);

showDailyQuote();
displayFavorites();