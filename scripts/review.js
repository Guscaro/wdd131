
const year = document.querySelector("#currentyear");

const today = new Date();

year.textContent = today.getFullYear();

document.getElementById("lastModified").textContent = `Last Modification: ${document.lastModified}`;

const reviewDisplay = document.querySelector("#reviewCount");
let numReviews = Number(window.localStorage.getItem("numReviews-ls")) || 0;

numReviews++;
reviewDisplay.textContent = numReviews;
localStorage.setItem("numReviews-ls", numReviews);
