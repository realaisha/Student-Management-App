import Students from "../pages/Students";

function StudentCard({ name, age, course, onDelete, onEdit}){
    return (
        <div>
            <h1>{name}</h1>
            <p>Age: {age}</p>
            <p>Course: {course}</p>
            <button onClick={onDelete}>Delete</button>
            <button onClick={onEdit}>Edit</button>

        </div>
    )
}

export default StudentCard;