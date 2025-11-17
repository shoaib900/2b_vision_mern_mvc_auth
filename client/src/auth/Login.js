import axios from 'axios';
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post("http://localhost:9000/login", { email, password })
            .then(res => {
                console.log(res.data)
                localStorage.setItem("jwt",res.data.jsonwebtoken)
                navigate("/")
            })
            .catch(error => console.log(error))
        setEmail("");
        setPassword("");
    };

    return (
        <div>
            <form action="" onSubmit={handleSubmit}>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Enter the email' />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Enter the password' />
                <button>Login</button>
                <br />
                <span>Already have an account: <Link to={"/signup"}>Signup</Link></span>
            </form>

        </div>
    )
}

export default Login
