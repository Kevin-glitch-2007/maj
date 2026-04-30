import { useState, useEffect, useCallback } from 'react'
import { fetchMovies, createMovie, updateMovie, deleteMovie } from '../api/movies.service'

export const useMovies = () => {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [genreFilter, setGenreFilter] = useState('')
  const [statutFilter, setStatutFilter] = useState('')
  const [noteMin, setNoteMin] = useState(0)

  // Charger les films
  const loadMovies = useCallback(async () => {
    try {
      setLoading(true)
      const result = await fetchMovies()
      
      if (result.success) {
        setMovies(result.data)
        setError(null)
      } else {
        setError(result.error)
      }
    } catch (err) {
      setError('Erreur lors du chargement des films')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [])

  // Charger au montage
  useEffect(() => {
    loadMovies()
  }, [loadMovies])

  // Ajouter un film
  const addMovie = async (movieData) => {
    try {
      setLoading(true)
      const result = await createMovie(movieData)
      
      if (result.success) {
        await loadMovies() // Recharger la liste
        return { success: true }
      } else {
        setError(result.error)
        return { success: false, error: result.error }
      }
    } catch (err) {
      setError('Erreur lors de l\'ajout du film')
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }

  // Modifier un film
  const editMovie = async (id, movieData) => {
    try {
      setLoading(true)
      const result = await updateMovie(id, movieData)
      
      if (result.success) {
        await loadMovies() // Recharger la liste
        return { success: true }
      } else {
        setError(result.error)
        return { success: false, error: result.error }
      }
    } catch (err) {
      setError('Erreur lors de la modification du film')
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }

  // Supprimer un film
  const removeMovie = async (id) => {
    try {
      setLoading(true)
      const result = await deleteMovie(id)
      
      if (result.success) {
        await loadMovies() // Recharger la liste
        return { success: true }
      } else {
        setError(result.error)
        return { success: false, error: result.error }
      }
    } catch (err) {
      setError('Erreur lors de la suppression du film')
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }

  // Films filtrés
  const filteredMovies = movies.filter((movie) => {
    return (
      movie.titre.toLowerCase().includes(search.toLowerCase()) &&
      (genreFilter === '' || movie.genre === genreFilter) &&
      (statutFilter === '' || movie.statut === statutFilter) &&
      movie.note >= noteMin
    )
  })

  return {
    // Données
    movies: filteredMovies,
    allMovies: movies,
    loading,
    error,
    
    // Filtres
    search,
    setSearch,
    genreFilter,
    setGenreFilter,
    statutFilter,
    setStatutFilter,
    noteMin,
    setNoteMin,
    
    // Actions
    addMovie,
    editMovie,
    removeMovie,
    loadMovies
  }
}