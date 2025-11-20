import React from 'react'
import type { Character } from '../store/slices/characterSlice'

interface CharacterCardProps {
  character: Character
  isAdmin: boolean
  onEdit: (id: number) => void
  onDelete: (id: number) => void
}

const CharacterCard: React.FC<CharacterCardProps> = ({ character, isAdmin, onEdit, onDelete }) => {
  return (
    <div>
      {character.image && <img src={character.image} alt={character.name} />}
      <h3>{character.name}</h3>
      <p>Status: {character.status}</p>
      <p>Species: {character.species}</p>

      {isAdmin && (
        <>
          <button onClick={() => onEdit(character.id)}>Editar</button>
          <button onClick={() => onDelete(character.id)}>Eliminar</button>
        </>
      )}
    </div>
  )
}

export default CharacterCard
