import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  Rating
} from "@mui/material"
import EditIcon from "@mui/icons-material/Edit"
import DeleteIcon from "@mui/icons-material/Delete"

function FilmTable({ films, modifierFilm, supprimerFilm }) {
  return (
    <Table>
      <TableHead>
        <TableRow sx={{ background: "#f5f5f5" }}>
          <TableCell>Titre</TableCell>
          <TableCell>Année</TableCell>
          <TableCell>Genre</TableCell>
          <TableCell>Note</TableCell>
          <TableCell>Statut</TableCell>
          <TableCell>Actions</TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
        {films.map((film, index) => (
          <TableRow key={film._id || index}>
            <TableCell>{film.titre}</TableCell>
            <TableCell>{film.annee}</TableCell>
            <TableCell>{film.genre}</TableCell>
            <TableCell>
              <Rating value={film.note / 2} readOnly precision={0.5} />
            </TableCell>
            <TableCell>
              <Chip
                label={film.statut}
                color={film.statut === "Regardé" ? "success" : "primary"}
              />
            </TableCell>
            <TableCell>
              <EditIcon
                sx={{ cursor: "pointer", mr: 1 }}
                onClick={() => modifierFilm(film, index)}
              />
              <DeleteIcon
                sx={{ cursor: "pointer" }}
                onClick={() => supprimerFilm(film, index)}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default FilmTable  // ✅ Ajoutez cette ligne