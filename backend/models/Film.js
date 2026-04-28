const mongoose = require('mongoose');

const filmSchema = new mongoose.Schema({
  titre: {
    type: String,
    required: [true, 'Le titre est obligatoire'],
    trim: true,
    maxlength: [100, 'Le titre ne peut pas dépasser 100 caractères']
  },
  annee: {
    type: Number,
    required: [true, 'L\'année est obligatoire'],
    min: [1900, 'L\'année doit être ≥ 1900'],
    max: [2100, 'L\'année doit être ≤ 2100']
  },
  genre: {
    type: String,
    required: [true, 'Le genre est obligatoire'],
    enum: ['Drame', 'Comédie', 'Action', 'Horreur']
  },
  statut: {
    type: String,
    required: [true, 'Le statut est obligatoire'],
    enum: ['Regardé', 'À regarder']
  },
  note: {
    type: Number,
    required: true,
    min: 0,
    max: 10,
    default: 5
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Film', filmSchema);