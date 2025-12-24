const mongoose = require("mongoose");
const mongoConnection = process.env.MONGODB_CONNECTION;

const movieSchema = new mongoose.Schema({
  title: String,
  year: Number,
  genres: [String],
  cast: [String],
  thumbnail: String,
});

const Movie = mongoose.model("movie", movieSchema);

mongoose
  .connect(mongoConnection)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error(err));

async function getLatestMovies(limit = 20) {
  return await Movie.find().sort({ year: -1 }).limit(limit);
}

async function searchMovies(query) {
  return await Movie.find({
    $or: [
      { title: { $regex: query, $options: "i" } },
      { cast: { $elemMatch: { $regex: query, $options: "i" } } },
    ],
  }).sort({ year: -1 });
}

async function filterByGenre(genre) {
  return await Movie.find({ genres: genre }).sort({ year: -1 }).limit(20);
}

async function getMovieById(id) {
  return await Movie.findById(id);
}

module.exports = { getLatestMovies, searchMovies, filterByGenre, getMovieById };
