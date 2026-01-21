import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Faculty_List() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    const apiUrl = "https://68c8e8c3ceef5a150f62a37a.mockapi.io/Faculties";

    useEffect(() => {
        fetch(apiUrl)
            .then(response => response.json())
            .then(data => setData(data))
            .catch(error => console.error('Error fetching data:', error))
            .finally(() => setLoading(false));
    }, [0]);

    return (
        <>
            {loading
                ? <h1>Loading.....</h1> :
                <>
                    <h1 className="text-center">Faculty List</h1>
                    <Link to={"/faculty/add"} className="btn btn-primary">Add Faculty</Link>
                    <div className="container d-flex flex-wrap justify-content-evenly">
                        {data.map((faculty) => {
                            return (
                                <div className="card col-4 me-3 mb-3" style={{ width: "18rem", margin: "10px" }} key={faculty.id}>
                                    <img src={faculty.FacultyImage} className="card-img-top rounded" alt={faculty.FacultyName} />
                                    <div className="card-body">
                                        <h5 className="card-title">{faculty.FacultyName}</h5>
                                        <p className="card-text">Experience: {faculty.FacultyExperience}</p>
                                        <Link className="btn btn-primary" to={"/faculty/" + faculty.id}>Read More</Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div >
                </>}
        </>
    );
}