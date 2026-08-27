import Student from "./component/Student";
function App() {
  return(
    <div>
    <h1>React Props Example</h1>
      <Student
       name="ABC"
       roll="101"
      course="Bcs"
      college="NCK Kolhapur"
      />
    </div>
  );
}
export default App;
