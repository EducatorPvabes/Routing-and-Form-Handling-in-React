import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./assets/component/Home";
import Login from "./assets/component/Login";
import Dashboard from "./assets/component/Dashboard";
import Registration from "./assets/component/Registration";

function App() {
  const [userData, setUserData] = useState(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/register"
          element={<Registration setUserData={setUserData} />}
        />

        <Route
          path="/login"
          element={<Login userData={userData} />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard userData={userData} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
