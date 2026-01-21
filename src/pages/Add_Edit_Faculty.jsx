import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function Add_Faculty() {
    const [faculty, setFaculty] = useState({
        FacultyName: "",
        FacultyExperience: "",
        FacultyImage: ""
    });
    const [loading, setLoading] = useState(true);

    const [editIndex, setEditIndex] = useState(null);

    const { id } = useParams();

    const navigate = useNavigate();

    const apiUrl = "https://68c8e8c3ceef5a150f62a37a.mockapi.io/Faculties";

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFaculty({
            ...faculty,
            [name]: value
        });
    };

    let editApiUrl = apiUrl + "/" + id;

    useEffect(() => {
        setEditIndex(id);

        if (editIndex >= 0) {
            fetch(editApiUrl, { method: "GET" })
                .then(response => response.json())
                .then(response => setFaculty(response))
                .finally(() => setLoading(false));
        }
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!faculty.FacultyName || !faculty.FacultyExperience) {
            alert("All Fields Are Required");
            return;
        }

        if (editIndex != 0) {
            fetch(editApiUrl, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(faculty)
            })
                .then(response => response.json())
                .then(() => {
                    setFaculty({
                        FacultyName: "",
                        FacultyExperience: "",
                        FacultyImage: ""
                    });
                })
                .then(res => {
                    navigate("/faculty");
                })
                .catch((error) => {
                    console.error("Error:", error);
                });
        } else {
            fetch(apiUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(faculty)
            })
                .then(response => response.json())
                .then(() => {
                    setFaculty({
                        FacultyName: "",
                        FacultyExperience: "",
                        FacultyImage: ""
                    });
                })
                .then(res => {
                    navigate("/faculty");
                })
                .catch((error) => {
                    console.error("Error:", error);
                });
        }
    };

    return (
        <div>
            {editIndex && loading ? <h1>Loading...</h1> :
                <>
                    <div className='container shadow-box bg-body-tertiary rounded mt-5'>
                        <h1 className='text-center'>Faculty Management</h1>
                        <form onSubmit={(e) => { handleSubmit(e); return false; }}>
                            <input
                                type="text"
                                name="FacultyName"
                                value={faculty.FacultyName}
                                onChange={handleChange}
                                placeholder="Faculty Name"
                                className="form-control mt-2 mb-2"
                            />
                            <input
                                type="number"
                                name="FacultyExperience"
                                value={faculty.FacultyExperience}
                                onChange={handleChange}
                                placeholder="Faculty Experience (in years)"
                                className="form-control mb-2"
                            />
                            <input
                                type="text"
                                name="FacultyImage"
                                className="form-control mb-2"
                                value={"Faculty Image"}
                                readOnly
                                disabled
                            />
                            <div className='text-center mt-2'>
                                <button type="submit" className='btn btn-primary mb-3'>Submit</button>
                            </div>
                        </form>
                    </div>
                </>}
        </div>
    );
}