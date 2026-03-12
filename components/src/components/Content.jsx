import React from "react";
import styled from "styled-components";

const content = () => {
  // *internal CSS
  let headingStyle = {
    backgroundColor: " red",
    color: "white",
    boxShadow: "5px 5px 5px black",
  };

  const Button = styled.button`
    background-color: blue;
    color: white;
    width: 100px;
    height: 50px;
    border-radius: 10px;
  `;

  function printSomething(){
    console.log("Something");
  }

  return (
    <main>
      {/* Using Inline CSS */}
      {/* <h1 style={{backgroundColor:"black",color:"red"}}>Main Content</h1> */}
      <h1 style={headingStyle}>PragadeesT</h1>
      <Button onClick={printSomething}>Click Me</Button>
    </main>
  );
};

export default content;
