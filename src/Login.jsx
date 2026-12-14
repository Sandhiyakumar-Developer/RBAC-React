import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

const DEMO_USERS = [
    { role: 'admin', email: 'admin@demo.com', password: 'admin123', dashboard: true, report: true, settings: true, user: true },
    { role: 'editor', email: 'editor@demo.com', password: 'editor123', dashboard: true, report: true, settings: false, user: false },
    { role: 'viewer', email: 'viewer@demo.com', password: 'viewer123', dashboard: false, report: false, settings: false, user: false },
];

export default function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate()
    const user = JSON.parse(sessionStorage.getItem("user"))

    const fillDemoCredentials = (user) => {
        setEmail(user.email);
        setPassword(user.password);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (email && password) {
            const foundUser = DEMO_USERS.find((u) => u.email === email && u.password === password);
            sessionStorage.setItem('user', JSON.stringify(foundUser))
            navigate('/');
        } else {
            alert('Enter emailID and Password')
        }
    }



    return (
        <>
            <div>
                <h2>LOGIN</h2>

                <form onSubmit={handleSubmit}>
                    <div>
                        <label> Email </label>
                        <input type="text" value={email} placeholder='Enter EmailID' onChange={(e) => setEmail(e.target.value)} />
                    </div>

                    <div>
                        <label>Password</label>
                        <input type="password" value={password} placeholder='Enter Password' onChange={(e) => setPassword(e.target.value)} />
                    </div>

                    <button type="submit">Sign In</button>
                </form>
                <div>
                    <button type='button' onClick={() => { fillDemoCredentials(DEMO_USERS[0]) }}>Login as Admin</button>
                    <button type='button' onClick={() => { fillDemoCredentials(DEMO_USERS[1]) }}>Login as Editor</button>
                    <button type='button' onClick={() => { fillDemoCredentials(DEMO_USERS[2]) }}>Login as viewer</button>
                </div>
            </div>
        </>
    )
}