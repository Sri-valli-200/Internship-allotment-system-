import { useEffect, useState } from "react";
import { getStudents } from "../api/studentApi";

function StudentList() {

    const [students, setStudents] = useState([]);

    useEffect(() => {

        getStudents()
            .then((res) => {
                setStudents(res.data);
            });

    }, []);

    return (
        <div>
            {students.map(student => (
                <h3 key={student.id}>
                    {student.fullName}
                </h3>
            ))}
        </div>
    );
}

export default StudentList;