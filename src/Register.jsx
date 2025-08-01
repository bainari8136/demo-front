import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";


export default function Register() {

    const navigate=useNavigate();


    const [FormData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...FormData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Get CSRF cookie
            await axios.get('http://localhost:8000/sanctum/csrf-cookie', {
                withCredentials: true
            });

            // Register user
            const response = await axios.post(
                'http://localhost:8000/register',
                FormData,
                {
                    withCredentials: true,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            ).then(Response=>{
                if(Response.data.status){
                   
                    navigate('/login');
                }
            });

            //console.log('Status:', response.status);

        } catch (error) {
            console.error('Error during registration:', error);
            alert('An error occurred during registration');
        }
    };

    return (
        <div>
            <h1>Register Page</h1>
            <form onSubmit={handleSubmit}>
                <label>
                    Username:
                    <input
                        type="text"
                        name="name"
                        value={FormData.name}
                        onChange={handleChange} />
                </label>
                <br />
                <label>
                    Email
                    <input type="email"
                        name="email"
                        value={FormData.email}
                        onChange={handleChange} />
                </label>
                <br />
                <label>
                    Password:
                    <input
                        type="password"
                        name="password"
                        value={FormData.password}
                        onChange={handleChange} />
                </label>
                <br />
                <button type="submit">Register</button>
            </form>
        </div>
    );
}