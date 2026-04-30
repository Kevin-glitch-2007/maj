import {
  TextField,
  Select,
  MenuItem,
  Slider,
  Typography,
  FormControl,
  InputLabel
} from "@mui/material"

function FilmFilters({
  search,
  setSearch,
  genreFilter,
  setGenreFilter,
  statutFilter,
  setStatutFilter,
  noteMin,
  setNoteMin
}) {
  return (
    <div style={{
      display: "flex",
      gap: "15px",
      marginBottom: "20px",
      alignItems: "center"
    }}>
      <TextField
        label="Rechercher par titre"
        size="small"
        sx={{ flex: 1 }}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <FormControl size="small" sx={{ flex: 1 }}>
        <InputLabel>Genre</InputLabel>
        <Select
          value={genreFilter}
          label="Genre"
          onChange={(e) => setGenreFilter(e.target.value)}
        >
          <MenuItem value=""><em>Tous</em></MenuItem>
          <MenuItem value="Drame">Drame</MenuItem>
          <MenuItem value="Comédie">Comédie</MenuItem>
          <MenuItem value="Action">Action</MenuItem>
          <MenuItem value="Horreur">Horreur</MenuItem>
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ flex: 1 }}>
        <InputLabel>Statut</InputLabel>
        <Select
          value={statutFilter}
          label="Statut"
          onChange={(e) => setStatutFilter(e.target.value)}
        >
          <MenuItem value=""><em>Tous</em></MenuItem>
          <MenuItem value="Regardé">Regardé</MenuItem>
          <MenuItem value="À regarder">À regarder</MenuItem>
        </Select>
      </FormControl>

      <div style={{ width: "200px" }}>
        <Typography variant="body2">
          Note minimale {noteMin}/10
        </Typography>
        <Slider
          value={noteMin}
          onChange={(e, v) => setNoteMin(v)}
          min={0}
          max={10}
        />
      </div>
    </div>
  )
}

export default FilmFilters  // ✅ Ajoutez cette ligne