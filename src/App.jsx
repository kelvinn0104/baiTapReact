import { useState } from "react";
import "./App.css";

function App() {
  const currentHour = new Date().getHours();
  const [hello, setHello] = useState("Chao ban");

  function updateHello() {
    if (currentHour >= 5 && currentHour <= 12) {
      setHello("Chao buoi sang");
    } else if (currentHour > 12 && currentHour <= 18) {
      setHello("Chao buoi trua");
    } else if (currentHour > 18) {
      setHello("Chao buoi toi");
    }
  }

  return (
    <>
      <h1>{hello}</h1>
      <button onClick={updateHello}>Cap nhat loi chao</button>
    </>
  );
}

export default App;
