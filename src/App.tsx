// import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from './store/store'
import { toggleUserType } from './store/slices/authSlice'

import Home from './pages/home'
import CreateCharacter from './pages/createCharacter.tsx'
import EditCharacter from './pages/editCharacter.tsx'

function App() {

  const dispatch = useDispatch<AppDispatch>();
  const userType = useSelector((state: RootState) => state.auth.userType);
  
  const handleChangeUserType =() => {
    dispatch(toggleUserType());
  }

  return (
    <>
      <div>
        <button onClick={() => handleChangeUserType()}>Cambiar a {userType === "admin" ? "user" : "admin"}</button>
        <span>Usuario actual: {userType}</span>
      </div>

      <Router>
        <Link to="/">Homeee</Link>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/create" element={<CreateCharacter />} />
          <Route path="/edit/:id" element={<EditCharacter />} />
        </Routes>
      </Router>
    </>
  );
}

export default App
