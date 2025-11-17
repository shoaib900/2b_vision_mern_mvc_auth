import axios from 'axios';
import { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'

function Signup() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();


    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post("http://localhost:9000/signup", {username,email,password})
            .then(res => {console.log(res.data)
                navigate("/login")
            })
            .catch(error => console.log(error))
        setUsername("");
        setEmail("");
        setPassword("");
    };

    return (
        <div>
            <form action="" onSubmit={handleSubmit}>
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder='Enter the username' />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Enter the email' />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Enter the password' />
                <button>Signup</button>
                <br />
                <span>Already have an account: <Link to={"/login"}>Login</Link></span>
            </form>

        </div>
    )
}

export default Signup
