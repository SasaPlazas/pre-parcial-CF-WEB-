import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import type { RootState } from '../store/store'
import SearchInput from '../componets/searchInput'
import { setSearchTerm, type Character, setCharacters, deleteCharacter } from '../store/slices/characterSlice'
import { useGetCharactersQuery } from '../services/fetchRickandMorty'
import CharacterCard from '../componets/characterCard'
// import CharacterForm from '../componets/characterForm';
 
const Home: React.FC = () => {
   
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data, isLoading, error } = useGetCharactersQuery()

  const { items, searchTerm } = useSelector((state: RootState) => state.characters)
  const userType = useSelector((state: RootState) => state.auth.userType);
  const isAdmin = userType === "admin";

  useEffect(() => {
    if (data && items.length === 0) {
      dispatch(setCharacters(data as Character[]))
    }
  }, [dispatch, data, items.length])

  const filtered = items.filter((character) =>
    character.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

   return (
    <div>
      <h1>Rick and Morty</h1>
      <SearchInput value={searchTerm} onChange={(value) => dispatch(setSearchTerm(value))} />

      {
        isAdmin && (
          <div>
            <button onClick={() => navigate("/create")}>Crear personaje</button>
          </div>
        )
      }

      {isLoading && <p>Cargando...</p>}
      {error && <p>Error al cargar personajes</p>}

      <div>
        {filtered.map((character: Character) => (
          <CharacterCard
            key={character.id}
            character={character}
            isAdmin={isAdmin}
            onEdit={() => navigate(`/edit/${character.id}`)}
            onDelete={() => dispatch(deleteCharacter(character.id))}
          />
        ))}
      </div>
    </div>
   )
 }
 
 export default Home
 
