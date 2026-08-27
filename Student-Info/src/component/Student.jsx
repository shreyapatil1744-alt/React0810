function Student(props){
    return(
        <div>               
        <h2>Student Information</h2>
        <p><b>Name:</b>{props.name}</p>
        <p><b>Roll No:</b>{props.roll}</p>
        <p><b>Course:</b>{props.course}</p>
        <p><b>College:</b>{props.college}</p>
        </div>
    );
}
export default Student; 