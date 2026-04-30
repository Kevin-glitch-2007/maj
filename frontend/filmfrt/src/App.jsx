import { useState } from 'react'
import { Container, Typography, Button, Card, CardContent, Alert, CircularProgress } from '@mui/material'
import FilmModal from './components/FilmModal'
import FilmFilters from './components/FilmFilters'
import FilmTable from './components/FilmTable'
import { useMovies } from './hooks/useMovies'
import './App.css'

function App() {
  const {
    movies,
    loading,
    error,
    search,
    setSearch,
    genreFilter,
    setGenreFilter,
    statutFilter,
    setStatutFilter,
    noteMin,
    setNoteMin,
    addMovie,
    editMovie,
    removeMovie
  } = useMovies()

  const [open, setOpen] = useState(false)
  const [editingMovie, setEditingMovie] = useState(null)

  const [film, setFilm] = useState({
    titre: '',
    annee: '',
    genre: '',
    statut: '',
    note: 5
  })

  /* INPUT HANDLERS */
  const handleChange = (e) => {
    setFilm({ ...film, [e.target.name]: e.target.value })
  }

  const handleSlider = (e, value) => {
    setFilm({ ...film, note: value })
  }

  /* OUVRIR MODAL POUR AJOUT */
  const ouvrirAjout = () => {
    setEditingMovie(null)
    setFilm({
      titre: '',
      annee: '',
      genre: '',
      statut: '',
      note: 5
    })
    setOpen(true)
  }

  /* OUVRIR MODAL POUR MODIFICATION */
  const modifierFilm = (movie) => {
    setEditingMovie(movie)
    setFilm(movie)
    setOpen(true)
  }

  /* ENREGISTRER (AJOUT OU MODIFICATION) */
  const enregistrer = async (data) => {
    let result
    
    if (editingMovie) {
      // Modification
      result = await editMovie(editingMovie._id, data)
    } else {
      // Ajout
      result = await addMovie(data)
    }
    
    if (result.success) {
      setOpen(false)
    } else {
      alert('Erreur: ' + result.error)
    }
  }

  /* SUPPRIMER */
  const supprimerFilm = async (movie) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer "${movie.titre}" ?`)) {
      const result = await removeMovie(movie._id)
      if (!result.success) {
        alert('Erreur: ' + result.error)
      }
    }
  }

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <div className="header">
          <Typography variant="h4" component="h1">
            Ma liste de films
          </Typography>
          <button className="btn-ajouter" onClick={ouvrirAjout}>
            + Ajouter un film
          </button>
        </div>

        {/* Erreur */}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {/* Loading */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <CircularProgress />
            <Typography>Chargement des films...</Typography>
          </div>
        )}

        {/* Contenu principal */}
        {!loading && (
          <div className="card">
            <FilmFilters
              search={search}
              setSearch={setSearch}
              genreFilter={genreFilter}
              setGenreFilter={setGenreFilter}
              statutFilter={statutFilter}
              setStatutFilter={setStatutFilter}
              noteMin={noteMin}
              setNoteMin={setNoteMin}
            />

            {movies.length === 0 ? (
              <Typography align="center" sx={{ py: 4 }} color="textSecondary">
                Aucun film trouvé
              </Typography>
            ) : (
              <FilmTable
                films={movies}
                modifierFilm={modifierFilm}
                supprimerFilm={supprimerFilm}
              />
            )}
          </div>
        )}

        {/* Modal */}
        <FilmModal
          open={open}
          setOpen={setOpen}
          film={film}
          handleChange={handleChange}
          handleSlider={handleSlider}
          enregistrer={enregistrer}
          editIndex={editingMovie !== null}
        />
      </div>
    </div>
  )
}

export default App