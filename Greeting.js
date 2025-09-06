// Greeting.js
import React from 'react';

function Greeting() {
  function getMessage() {
    return "Hello, welcome to React!";
  }

  return <h1>{getMessage()}</h1>;
}

export default Greeting;
