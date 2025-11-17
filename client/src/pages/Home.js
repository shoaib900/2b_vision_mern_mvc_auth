import React from 'react'
import { useNavigate } from 'react-router-dom'
function Home() {

    const navigate = useNavigate();

    const handleLogout= ()=>{
        const data = localStorage.removeItem("jwt")
        if(!data){
            navigate('/login')
        }
    }
    
  return (
    <div>
        <h1> Home page</h1>

        <button onClick={handleLogout}>Logout</button>
      
    </div>
  )
}

export default Home
