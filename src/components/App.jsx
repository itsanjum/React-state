import React from "react";


function strike(){
  document.getElementById("root").style.textDecoration ="line-through";
}

function unStrike(){
  document.getElementById("root").style.textDecoration ="none";
}


function App() {
  return (
    <div>
    
      {/* <p style={isdone && strikethrough}>Buy milk</p> */}
      {/* <p style={isdone ? strikethrough : null}>Buy milk</p> */}
      <h1>Buy milk </h1>
      <button onClick={strike}>Change to strike through</button>
      <button onClick={unStrike}>Change back</button>

    </div>
  );
}

export default App;
