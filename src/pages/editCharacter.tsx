import CharacterForm from '../componets/characterForm'
import { useDispatch, useSelector } from 'react-redux'
import { updateCharacter, type Character } from '../store/slices/characterSlice'
import { useParams, useNavigate } from 'react-router-dom'
import type { RootState } from '../store/store'


const EditCharacter = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { id } = useParams<{ id: string }>();
  const character = useSelector((state: RootState) => state.characters.items.find((char) => char.id === Number(id)))
  if (!character) {
    navigate('/')
    return null
  }
  
  const handleSubmit = (values: { name: string; status: string; species: string }) => {
    
    const updated: Character = {
      ...character,
      ...values, 
    }
    dispatch(updateCharacter(updated))
    navigate('/')
  }
  
  return (
    <div>
      <h1>Edit Character</h1>
      <CharacterForm initialValues={character} onSubmit={handleSubmit} /> 
    </div>
  )
}

export default EditCharacter
