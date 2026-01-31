import { useState } from 'react';

function App() {
  const [username,setusername]=useState("")
  const [password,setpassword]=useState("")
  const [message,setmessage]=useState("")
  const [success,setsuccess]=useState(true)
  
  const handlesubmit=(e)=>{
    e.preventDefault()
    if(username===""|| password===""){
      setmessage("Please fill out all fields")
    }
    if(username==="user" && password==="password"){
      setmessage("Welcome, user!")
      setsuccess()
    }
    else{
      setmessage( "Invalid username or password")
    }
  }

  return (
    <div>
        <h1>Login Page</h1>

      {
        success && (

          <form onSubmit={handlesubmit}>
            <label>Username:</label>
            <input type="text" required placeholder="username" value={username} onChange={(e)=>setusername(e.target.value)}></input><br></br>
            <label>Password:</label>
            <input placeholder="password" required value={password} onChange={(e)=>setpassword(e.target.value)} type ="password"></input><br></br>
            <button>Submit</button>
          </form>

        )} 
        
      {message && <p>{message}</p>}

    </div>
  ); 
}

export default App;
