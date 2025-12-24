require("dotenv").config();
const express = require("express");
const path = require("path");
const Movie = require("./models/movieModel");

const app = express();
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

// الصفحة الرئيسية: أحدث 20 فيلم
app.get("/", async (req, res) => {
  const movies = await Movie.getLatestMovies();
  res.render("index", { movies });
});

// البحث الحي
app.get("/search", async (req, res) => {
  const query = req.query.q || "";
  const movies = query ? await Movie.searchMovies(query) : await Movie.getLatestMovies();
  res.render("index", { movies });
});

// الفلترة حسب النوع
app.get("/genre/:genre", async (req, res) => {
  const genre = req.params.genre;
  const movies = await Movie.filterByGenre(genre);
  res.render("index", { movies });
});

// صفحة تفاصيل فيلم
app.get("/movies/:id", async (req, res) => {
  const movieId = req.params.id;
  try {
    const movie = await Movie.getMovieById(movieId);
    res.render("movieDetails", { movie });
  } catch (err) {
    res.status(500).send("Movie not found");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
