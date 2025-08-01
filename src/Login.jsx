import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

export default function Login() {

    
   const navigate = useNavigate();
    // State to hold form data
    
    const [FormData, setFormData] = useState({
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
                'http://localhost:8000/login',
                FormData,
                {
                    withCredentials: true,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            ).then(Response=>{
                
                if(Response.data.role[0]=='applicant'){
                    navigate('/applicant',{user:Response.data.user });
                } 
               //console.log(Response.data.user)
            });

            //console.log('Status:', response.status);

        } catch (error) {
            console.error('Error during login :', error);
            alert('An error occurred during login');
        }
    };

    return (
        <div>
            <h1>Login Page</h1>
            <form onSubmit={handleSubmit}>
              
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
                <button type="submit">Login</button>
            </form>
        </div>
    );
}