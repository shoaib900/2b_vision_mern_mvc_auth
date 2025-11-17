import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function PrivateRoute({ children }) {

    const navigate = useNavigate();

    const isAuthenticated = localStorage.getItem("jwt")

    useEffect(() => {

        if (!isAuthenticated) {
            navigate("/login")
        }
    })
    return (
        <>
            {children}
        </>
    )
}
export default PrivateRoute
