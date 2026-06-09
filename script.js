var dateEl = document.querySelector(".date");
var image = document.querySelector(".image");
var explanation = document.querySelector(".explanation");
var link = document.querySelector(".link");
var loader = document.querySelector(".loader");

var apiKey = "HN2xY9E2oLaPpof0fCYvA1PfWOsGghrPxcVtlDZ6";
var url = "https://api.nasa.gov/planetary/apod?api_key=" + apiKey;

loader.style.display = "block";

fetch(url)
    .then(response => response.json())
    .then(data => {
        loader.style.display = "none";
        dateEl.textContent = data.date;

        if (data.media_type === "image") {
            image.src = data.url;
            image.style.display = "block";
        }
        explanation.textContent = data.explanation;

        link.href = data.hdurl || data.url;
        link.textContent = data.title;
    })
    .catch(error => {
        loader.style.display = "none";
        console.log(error);
        dateEl.textContent = "Failed to load data.";
    });