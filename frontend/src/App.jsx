import { useState } from "react";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";

function App() {
    const [refresh, setRefresh] = useState(false);

    return (
        <div style={{ padding: "20px" }}>
            <h1>Student Management System</h1>

            <AddStudent onStudentAdded={() => setRefresh(!refresh)} />
            <StudentList refresh={refresh} />
        </div>
    );
}

export default App;