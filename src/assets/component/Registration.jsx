import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Registration({ setUserData }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function captureData(e) {
    e.preventDefault();

    const myData = { name, email, password };
    console.log("Registered:", myData);

    setUserData(myData);
    navigate("/login");
  }

  return (
    <form onSubmit={captureData}>
      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button type="submit">Register</button>
    </form>
  );
}

export default Registration;
