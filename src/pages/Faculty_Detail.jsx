import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function Faculty_Detail() {
    const [faculty, setFaculty] = useState({});
    const [loading, setLoading] = useState(true);
    const { id } = useParams();
    const navigate = useNavigate();

    const apiUrl = `https://68c8e8c3ceef5a150f62a37a.mockapi.io/Faculties/${id}`;

    useEffect(() => {
        fetch(apiUrl, { method: "GET" })
            .then(response => response.json())
            .then(data => setFaculty(data))
            .catch(error => console.error('Error fetching data:', error))
            .finally(() => setLoading(false));
    }, []);

    const handleDelete = () => {
        if (confirm("Are You Sure ?")) {
            fetch(apiUrl, { method: "DELETE" })
                .then(response => response.json())
                .then(() => {
                    navigate("/faculty");
                })
                .catch(error => console.error('Error deleting faculty:', error));
        }
    };

    const handleUpdate = () => {
        navigate("/faculty/update/" + id);
    }

    return (
        <>
            {loading
                ? <h1>Loading....</h1> :
                <>
                    <h1>Faculty Details</h1>
                    <Link to="/faculty" className="btn btn-primary me-2">Back</Link>
                    <button onClick={handleUpdate} className="btn btn-warning me-2">Update</button>
                    <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
                    <div className="card mb-3" style={{ maxWidth: "540px" }}>
                        <div className="row g-0">
                            <div className="col-md-4">
                                <img src={faculty.FacultyImage} className="card-img-top rounded" alt={faculty.FacultyName} />
                            </div>
                            <div className="col-md-8">
                                <div className="card-body">
                                    <h5 className="card-title">{faculty.FacultyName}</h5>
                                    <p className="card-text">Experience: {faculty.FacultyExperience}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </>}

        </>
    );
}