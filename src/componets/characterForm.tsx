import React from 'react'
import type { Character } from '../store/slices/characterSlice'
import { useState } from 'react'

interface CharacterFormProps {
  initialValues?: Partial<Character>
  onSubmit: (values: { name: string; status: string; species: string }) => void
}

const CharacterForm: React.FC<CharacterFormProps> = ({ initialValues, onSubmit }) => {
  const [name, setName] = useState(initialValues?.name || '')
  const [status, setStatus] = useState(initialValues?.status || '')
  const [species, setSpecies] = useState(initialValues?.species || '')

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault()
    onSubmit({ name, status, species })
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Nombre:
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
        </div>
        <div>
          <label>
            Estado:
            <input type="text" value={status} onChange={(e) => setStatus(e.target.value)} />
          </label>
        </div>
        <div>
          <label>
            Especie:
            <input type="text" value={species} onChange={(e) => setSpecies(e.target.value)} />
          </label>
          <button type="submit">Guardar</button>
        </div>
      </form>
    </div>
  )
}

export default CharacterForm
