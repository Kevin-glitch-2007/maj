const express = require('express');
const router = express.Router();
const {
  getFilms,
  getFilmById,
  createFilm,
  updateFilm,
  deleteFilm,
  filterFilms
} = require('../controllers/filmController');

// Routes spécifiques d'abord
router.get('/filter', filterFilms);
router.get('/', getFilms);
router.post('/', createFilm);

router.get('/:id', getFilmById);
router.put('/:id', updateFilm);
router.delete('/:id', deleteFilm);

module.exports = router;