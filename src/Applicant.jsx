import { useLocation } from 'react-router';

export default function Applicant() {
    const location = useLocation();
    const user = location.state?.user;

    return (
        <div>
            <h1>Applicant Page</h1>
            {user ? (
                <div>
                    <p>Welcome, {user.name}!</p>
                    <p>Email: {user.email}</p>
                </div>
            ) : (
                <p>No user data available.</p>
            )}
        </div>
    );
}