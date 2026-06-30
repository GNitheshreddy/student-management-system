import { useState } from "react";
import API from "../services/api";

function AddStudent({ onStudentAdded }) {
    const [name, setName] = useState("");
    const [branch, setBranch] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name || !branch) {
            alert("Please fill all fields");
            return;
        }

        try {
            await API.post("/students", {
                name,
                branch
            });

            setName("");
            setBranch("");

            onStudentAdded();
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div style={{ marginBottom: "20px" }}>
            <h2>Add Student</h2>

            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    placeholder="Branch"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                />

                <button type="submit">Add</button>
            </form>
        </div>
    );
}

export default AddStudent;