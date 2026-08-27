import {useState} from "react";
function App(){
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [message,setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    setMessage(`Hello ${name}! Your email is ${email}.`);
};

return (
  <div>
    <h1>React Even Handling Form</h1>

    <form onSubmit={handleSubmit}>
      <label>Name:,</label>
      <input
       type="text" 
      value={name} 
      onChange={(event) => setName(event.target.value)} 
      placeholder="Enter your name" 
      />
      <br /> <br />
      <label>Email:</label>
      <input 
      type="email"
      value={email} 
      onChange={(event) => setEmail(event.target.value)}
      placeholder="Enter your email" 
      />
      <br /> <br />


      <button type="submit">Submit</button>
    </form>

    <h3>{message}</h3>
  </div>
)
}
export default App;