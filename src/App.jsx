
// import React, { useState } from "react";
// import Component1 from "./component1";

// function App() {
//   const [value, setValue] = useState("");

//   return <Component1 value={value} setValue={setValue} />;
// }

// export default App;

import Login from "./components/Login";
import Profile from "./components/Profile";
import UserContextProvider from "./context/UserContextProvider";

import React from 'react'

function App() {
  return (
    <UserContextProvider>
      <h1>hello ji kya haal chal hai aapke mitro</h1>

      <Login/>
      <Profile/>
    </UserContextProvider>
    


  )
}

export default App