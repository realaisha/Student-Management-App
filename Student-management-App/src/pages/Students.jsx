import StudentCard from "../components/StudentCard"
import { useState } from "react";

function Students() {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [course, setCourse] = useState("");
    const [search, setSearch] = useState("");
    const [students, setStudents] = useState([
        { id: 1, name: "Aisha", age: 25, course: "React" },
        { id: 2, name: "John", age: 30, course: ".NET" },
        { id: 3, name: "Sarah", age: 22, course: "Go" }
        ]);
    const filteredStudents = students.filter(
    student => student.name.toLowerCase().includes(search.toLowerCase()))
    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState("");
    const [editAge, setEditAge] = useState("");
    const [editCourse, setEditCourse] = useState("");


    function addSubmit(event){
     event.preventDefault();
     
     setStudents([
    ...students,
    {
        id: students.length + 1,
        name,
        age,
        course
    }

    
    ])
    setName("");
    setAge("");
    setCourse("");;
    
    }

    function deleteStudent(id){

        setStudents(
            students.filter(student => student.id !== id)
        );   
     }
    function editStudent(id) {
        const student = students.find(student => student.id === id);

        setEditingId(id);
        setEditName(student.name);
        setEditAge(student.age);
        setEditCourse(student.course);
        }

     function saveEdit() {
        setStudents(
            students.map(student => {
            if (student.id === editingId) {
                return {
                    id: student.id,
                    name: editName,
                    age: editAge,
                    course: editCourse  
                };
            }

            return student;
            })
        );
        setEditingId(null);
    }


 return (
  <div className="page">

    <h1>🎓 Students</h1>

    <p className="subtitle">
      Manage your students below.
    </p>

    <label for="search">search</label>
    <input value={search} onChange={(event) => setSearch(event.target.value)}/>
     {search && (
            <div>
            
                {filteredStudents.length === 0 && (
                <p>Not found</p>
                )}

                {filteredStudents.map(student => (
                <StudentCard
                    key={student.id}
                    id={student.id}
                    name={student.name}
                    age={student.age}
                    course={student.course}
                    onDelete={() => deleteStudent(student.id)}
                />
            ))}
        </div>
            )}

    <div className="card">
        {<form onSubmit={addSubmit} method="POST">
            <div>
                <label for="name">Name:</label>
                <input value={name} onChange={(event) => setName(event.target.value)}/>
            </div>

            <div>
                <label for="age">Age:</label>
                <input value={age} onChange={(event) => setAge(event.target.value)}/>
            </div>

            <div>
                <label for="student-course">Course:</label>
                <input value={course} onChange={(event) => setCourse(event.target.value)}/>
            </div>

            <div>
                <button type="submit">Add Student</button>
            </div>
            </form>}

            {students.map(student => {
            return student.id === editingId ? (
                <div className="edit-form">
                    <input
                        value={editName}
                        onChange={(event) => setEditName(event.target.value)}
                    />

                    <input
                        type="number"
                        value={editAge}
                        onChange={(event) => setEditAge(event.target.value)}
                    />

                    <input
                        value={editCourse}
                        onChange={(event) => setEditCourse(event.target.value)}
                    />

                    <button onClick={saveEdit}>Save</button>
                    <button onClick={() => setEditingId(null)}>Cancel</button>
                    </div>
    
                
            ) : (
                <StudentCard
                key={student.id}
                id={student.id}
                name={student.name}
                age={student.age}
                course={student.course}
                onDelete={() => deleteStudent(student.id)}
                onEdit={() => editStudent(student.id)}
                />
            );
            })}
        </div>
    </div>
    )
}

export default Students;