const quote = document.getElementById("quote");
const author = document.getElementById("author");
const btn = document.getElementById("btn");
const loader = document.getElementById("loader");
const quoteBox = document.getElementById("quote-box");
const errorText = document.getElementById("error");
const category = document.getElementById("category");

const API_URL = "https://dummyjson.com/quotes";

async function getQuote() {

    loader.style.display = "block";
    quoteBox.classList.add("hidden");
    errorText.textContent = "";

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch quotes");
        }

        const data = await response.json();

        const quotes = data.quotes;

        const selectedCategory = category.value;

        let filteredQuotes = quotes;

        // Simple filtering logic

        if (selectedCategory === "love") {
            filteredQuotes = quotes.filter(q =>
                q.quote.toLowerCase().includes("love"));
        }

        else if (selectedCategory === "success") {
            filteredQuotes = quotes.filter(q =>
                q.quote.toLowerCase().includes("success"));
        }

        else if (selectedCategory === "life") {
            filteredQuotes = quotes.filter(q =>
                q.quote.toLowerCase().includes("life"));
        }

        else if (selectedCategory === "happiness") {
            filteredQuotes = quotes.filter(q =>
                q.quote.toLowerCase().includes("happy"));
        }

        // Random quote

        const randomQuote =
            filteredQuotes[Math.floor(Math.random() * filteredQuotes.length)];

        quote.textContent = `"${randomQuote.quote}"`;
        author.textContent = `— ${randomQuote.author}`;

        quoteBox.classList.remove("hidden");

    } catch (error) {

        errorText.textContent =
            "⚠️ Something went wrong. Please try again.";

    } finally {

        loader.style.display = "none";

    }
}

btn.addEventListener("click", getQuote);