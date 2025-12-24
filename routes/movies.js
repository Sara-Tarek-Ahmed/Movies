const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movieController");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "public/img/uploades/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// CRUD Routes
router.get("/movies", movieController.index);
router.get("/movies/show/:id", movieController.show);
router.get("/movies/createForm", movieController.createForm);
router.post("/movies/store", upload.single("thumbnail"), movieController.store);
router.get("/movies/updateForm/:id", movieController.updateForm);
router.post(
  "/movies/update",
  upload.single("thumbnail"),
  movieController.update
);
router.get("/movies/destroy/:id", movieController.destroy);

module.exports = router;
