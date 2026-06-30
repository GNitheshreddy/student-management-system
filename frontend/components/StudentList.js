import { useEffect, useState } from "react";
import API from "../services/api";
import UpdateStudent from "./UpdateStudent";

function StudentList() {
    const [students, setStudents] = useState([]);
    const [editingStudent, setEditingStudent] = useState(null);

    const fetchStudents = async () => {
        try {
            const res = await API.get("/students");
            setStudents(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []); // 🔥 RUN ONLY ONCE (IMPORTANT FIX)

    const deleteStudent = async (id) => {
        await API.delete(`/students/${id}`);
        fetchStudents(); // refresh after delete
    };

    return (
        <div>
            <h2>Student List</h2>

            {students.map((student) => (
                <div key={student.id}>
                    {student.name} - {student.branch}

                    <button onClick={() => setEditingStudent(student)}>
                        Edit
                    </button>

                    <button onClick={() => deleteStudent(student.id)}>
                        Delete
                    </button>
                </div>
            ))}

            {editingStudent && (
                <UpdateStudent
                    student={editingStudent}
                    onUpdated={() => {
                        setEditingStudent(null);
                        fetchStudents(); // refresh after update
                    }}
                    onCancel={() => setEditingStudent(null)}
                />
            )}
        </div>
    );
}

export default StudentList;