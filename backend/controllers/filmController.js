const Film = require('../models/Film');

// @desc    Obtenir tous les films
// @route   GET /api/films
// @access  Public
const getFilms = async (req, res) => {
  try {
    const films = await Film.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: films.length,
      data: films
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des films',
      error: error.message
    });
  }
};


// @desc    Obtenir un film par ID
// @route   GET /api/films/:id
// @access  Public
const getFilmById = async (req, res) => {
  try {
    const film = await Film.findById(req.params.id);
    
    if (!film) {
      return res.status(404).json({
        success: false,
        message: 'Film non trouvé'
      });
    }
    
    res.status(200).json({
      success: true,
      data: film
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du film',
      error: error.message
    });
  }
};

// @desc    Créer un film
// @route   POST /api/films
// @access  Public
const createFilm = async (req, res) => {
  try {
    const film = await Film.create(req.body);
    
    res.status(201).json({
      success: true,
      data: film
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Erreur lors de la création du film',
      error: error.message
    });
  }
};

// @desc    Mettre à jour un film
// @route   PUT /api/films/:id
// @access  Public
const updateFilm = async (req, res) => {
  try {
    const film = await Film.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );
    
    if (!film) {
      return res.status(404).json({
        success: false,
        message: 'Film non trouvé'
      });
    }
    
    res.status(200).json({
      success: true,
      data: film
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Erreur lors de la mise à jour du film',
      error: error.message
    });
  }
};

// @desc    Supprimer un film
// @route   DELETE /api/films/:id
// @access  Public
const deleteFilm = async (req, res) => {
  try {
    const film = await Film.findByIdAndDelete(req.params.id);
    
    if (!film) {
      return res.status(404).json({
        success: false,
        message: 'Film non trouvé'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Film supprimé avec succès'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression du film',
      error: error.message
    });
  }
};

// @desc    Filtrer les films
// @route   GET /api/films/filter?search=...&genre=...&statut=...&noteMin=...
// @access  Public
const filterFilms = async (req, res) => {
  try {
    const { search, genre, statut, noteMin } = req.query;
    
    let query = {};
    
    if (search) {
      query.titre = { $regex: search, $options: 'i' };
    }
    
    if (genre) {
      query.genre = genre;
    }
    
    if (statut) {
      query.statut = statut;
    }
    
    if (noteMin) {
      query.note = { $gte: parseInt(noteMin) };
    }
    
    const films = await Film.find(query).sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: films.length,
      data: films
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors du filtrage des films',
      error: error.message
    });
  }
};

module.exports = {
  getFilms,
  getFilmById,
  createFilm,
  updateFilm,
  deleteFilm,
  filterFilms
};