import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ userData }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function verification(e) {
    e.preventDefault();

    console.log("Login Try:", email, password);

    if (!userData) {
      alert("Please register first");
      return;
    }

    if (userData.email === email && userData.password === password) {
      alert("Login Successful");
      navigate("/dashboard");
    } else {
      alert("Invalid Credentials");
    }
  }

  return (
    <form onSubmit={verification}>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button type="submit">Login</button>
    </form>
  );
}

export default Login;
