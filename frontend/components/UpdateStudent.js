import { useState } from "react";
import API from "../services/api";

function UpdateStudent({ student, onUpdated, onCancel }) {
    const [name, setName] = useState(student.name);
    const [branch, setBranch] = useState(student.branch);

    const handleUpdate = async (e) => {
        e.preventDefault();

        if (!name || !branch) {
            alert("All fields required");
            return;
        }

        try {
            await API.put(`/students/${student.id}`, {
                name,
                branch
            });

            onUpdated(); // refresh list
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div style={{
            border: "1px solid gray",
            padding: "10px",
            marginTop: "10px"
        }}>
            <h3>Update Student</h3>

            <form onSubmit={handleUpdate}>
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                />

                <button type="submit">Update</button>
                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            </form>
        </div>
    );
}

export default UpdateStudent;