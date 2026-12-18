const movieSearch = document.getElementById("movie-search");
const searchBtn = document.querySelector(".search-btn");
const moviesContainer = document.querySelector(".movies-container");
const message = document.getElementById("msg");

const getMovies = async () => {
    const url = `https://api.tvmaze.com/search/shows?q=${movieSearch.value}`;
    const res = await fetch(url);
    const movies = await res.json();
    moviesContainer.innerHTML = "";
    console.log(movies);
    
    movies.forEach(movie => {
        const movieCard = document.createElement("div");
        movieCard.classList.add("movie-card");
        const movieImage = document.createElement("img");
        if (movie.show.image === null){
            movieImage.src = "https://placehold.co/210x295?text=No+Image";
        } else {
            movieImage.src = movie.show.image.medium;
        }
        
        movieCard.appendChild(movieImage);

        const movieTitle = document.createElement("h3");
        movieTitle.textContent = `Title: ${movie.show.name}`;
        movieCard.appendChild(movieTitle);

        const rating = document.createElement("p");
        rating.textContent = `Rating: ${movie.show.rating.average}`;
        movieCard.appendChild(rating);

        const movieYear = document.createElement("p");
        movieYear.textContent =`Year: ${movie.show.premiered.substring(0, 4)}`;
        movieCard.appendChild(movieYear);

        const movieGenres = document.createElement("p");
        movieGenres.textContent = `Genres: ${movie.show.genres.join(", ")}`;
        movieCard.appendChild(movieGenres);

        moviesContainer.appendChild(movieCard);
    });
};

searchBtn.addEventListener("click", () => {
    getMovies();
});