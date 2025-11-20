
import CharacterForm from '../componets/characterForm'
import { useDispatch } from 'react-redux'
import { addCharacter } from '../store/slices/characterSlice'
import { useNavigate } from 'react-router-dom'


const CreateCharacter = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()


  const handleSubmit =(values: {name: string, status: string, species: string}) => {
    const newCharacter = {
        id: Date.now(),
        name: values.name,
        status: values.status,
        species: values.species,
    }
    dispatch(addCharacter(newCharacter))
    navigate('/')
    
  }

  return (
    <div>
      <h1>Create Character</h1>
      <CharacterForm onSubmit={handleSubmit} />
    </div>
  )
}

export default CreateCharacter
