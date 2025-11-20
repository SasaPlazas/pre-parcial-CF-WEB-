import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit"; 

export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  image?: string;
}

export interface CharactersState {
  items: Character[]; 
  searchTerm: string; 
}

const initialState: CharactersState = {
  items: [],
  searchTerm: "",
};

export const CharacterSlice = createSlice({
  name: "characters",
  initialState,
  reducers: {
    setCharacters: (state, action: PayloadAction<Character[]>) => {
      state.items = action.payload;
    },
    addCharacter: (state, action: PayloadAction<Character>) => {
      state.items = [...state.items, action.payload];
    },
    deleteCharacter: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((character) => {
        return character.id !== action.payload;
      });
    },
    updateCharacter: (state, action: PayloadAction<Character>) => {
      state.items = state.items.map((character) => {
        return character.id === action.payload.id ? action.payload : character;
      });
    },

    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
  },
});

export const { setCharacters, addCharacter, updateCharacter, deleteCharacter, setSearchTerm } = CharacterSlice.actions;
export default CharacterSlice.reducer;
