import React, { useEffect } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Slider,
  Typography
} from '@mui/material'
import { useForm, Controller } from 'react-hook-form'

function FilmModal({ open, setOpen, enregistrer, editIndex, film }) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: film
  })

  useEffect(() => {
    reset(film)
  }, [film, reset])

  const onSubmit = (data) => {
    enregistrer(data)
    setOpen(false)
  }

  return (
    <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
      <DialogTitle>
        {editIndex !== null ? 'Modifier le film' : 'Ajouter un film'}
      </DialogTitle>

      <DialogContent>
        {/* TITRE */}
        <Controller
          name='titre'
          control={control}
          rules={{ required: 'Titre obligatoire' }}
          render={({ field }) => (
            <TextField
              {...field}
              label='Titre'
              fullWidth
              margin='normal'
              error={!!errors.titre}
              helperText={errors.titre?.message}
            />
          )}
        />

        {/* ANNEE */}
        <Controller
          name='annee'
          control={control}
          rules={{
            required: 'Année obligatoire',
            min: { value: 1900, message: 'Min 1900' },
            max: { value: 2100, message: 'Max 2100' }
          }}
          render={({ field }) => (
            <TextField
              {...field}
              type='number'
              label='Année'
              fullWidth
              margin='normal'
              error={!!errors.annee}
              helperText={errors.annee?.message}
            />
          )}
        />

        {/* GENRE */}
        <Controller
          name='genre'
          control={control}
          rules={{ required: 'Choisir un genre' }}
          render={({ field }) => (
            <FormControl fullWidth sx={{ mt: 2 }} error={!!errors.genre}>
              <InputLabel>Genre</InputLabel>
              <Select {...field} label='Genre'>
                <MenuItem value='Drame'>Drame</MenuItem>
                <MenuItem value='Comédie'>Comédie</MenuItem>
                <MenuItem value='Action'>Action</MenuItem>
                <MenuItem value='Horreur'>Horreur</MenuItem>
              </Select>
              <Typography color='error' variant='caption'>
                {errors.genre?.message}
              </Typography>
            </FormControl>
          )}
        />

        {/* STATUT */}
        <Controller
          name='statut'
          control={control}
          rules={{ required: 'Choisir un statut' }}
          render={({ field }) => (
            <FormControl fullWidth sx={{ mt: 2 }} error={!!errors.statut}>
              <InputLabel>Statut</InputLabel>
              <Select {...field} label='Statut'>
                <MenuItem value='Regardé'>Regardé</MenuItem>
                <MenuItem value='À regarder'>À regarder</MenuItem>
              </Select>
              <Typography color='error' variant='caption'>
                {errors.statut?.message}
              </Typography>
            </FormControl>
          )}
        />

        {/* NOTE */}
        <Controller
          name='note'
          control={control}
          render={({ field }) => (
            <div style={{ marginTop: 20 }}>
              <Typography>Note: {field.value || 5}/10</Typography>
              <Slider
                {...field}
                value={field.value || 5}
                onChange={(_, value) => field.onChange(value)}
                min={0}
                max={10}
              />
            </div>
          )}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={() => setOpen(false)}>Annuler</Button>
        <Button variant='contained' onClick={handleSubmit(onSubmit)}>
          Enregistrer
        </Button>
      </DialogActions>
    </Dialog>
  )
}

// ✅ TRÈS IMPORTANT - L'EXPORT DEFAULT MANQUAIT !
export default FilmModal