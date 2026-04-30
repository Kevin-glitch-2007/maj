// URL de l'API backend
const API_URL = 'http://localhost:5000/api/films'

// Récupérer tous les films
export const fetchMovies = async () => {
  try {
    const response = await fetch(API_URL)
    const data = await response.json()
    
    if (data.success) {
      return { success: true, data: data.data }
    } else {
      return { success: false, error: data.message }
    }
  } catch (error) {
    console.error('Erreur fetchMovies:', error)
    return { success: false, error: error.message }
  }
}

// Récupérer un film par ID
export const fetchMovieById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`)
    const data = await response.json()
    
    if (data.success) {
      return { success: true, data: data.data }
    } else {
      return { success: false, error: data.message }
    }
  } catch (error) {
    console.error('Erreur fetchMovieById:', error)
    return { success: false, error: error.message }
  }
}

// Créer un film
export const createMovie = async (movie) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(movie)
    })
    
    const data = await response.json()
    
    if (data.success) {
      return { success: true, data: data.data }
    } else {
      return { success: false, error: data.message }
    }
  } catch (error) {
    console.error('Erreur createMovie:', error)
    return { success: false, error: error.message }
  }
}

// Modifier un film
export const updateMovie = async (id, movie) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(movie)
    })
    
    const data = await response.json()
    
    if (data.success) {
      return { success: true, data: data.data }
    } else {
      return { success: false, error: data.message }
    }
  } catch (error) {
    console.error('Erreur updateMovie:', error)
    return { success: false, error: error.message }
  }
}

// Supprimer un film
export const deleteMovie = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })
    
    const data = await response.json()
    
    if (data.success) {
      return { success: true, message: data.message }
    } else {
      return { success: false, error: data.message }
    }
  } catch (error) {
    console.error('Erreur deleteMovie:', error)
    return { success: false, error: error.message }
  }
}

// Filtrer les films
export const filterMovies = async (filters) => {
  try {
    const queryParams = new URLSearchParams(filters).toString()
    const response = await fetch(`${API_URL}/filter?${queryParams}`)
    const data = await response.json()
    
    if (data.success) {
      return { success: true, data: data.data }
    } else {
      return { success: false, error: data.message }
    }
  } catch (error) {
    console.error('Erreur filterMovies:', error)
    return { success: false, error: error.message }
  }
}