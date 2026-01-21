import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="container mt-5">
            <h1 className="text-center">Welcome to the Faculty Management System</h1>
            <p className="text-center">This application allows you to manage faculty details, including adding, editing, and viewing faculty information.</p>
            <div className="text-center">
                <Link to="/faculty" className="btn btn-primary">View Faculty List</Link>
            </div>
        </div>
    );
}