import React from "react";

// Header component
function Header() {
  return (
    <header>
      <h1>WELCOME TO THIS COURSE!</h1>
    </header>
  );
}

// App component
function App() {
  return (
    <div>
      <Header />
      <p>
        React (also known as ReactJS) is a free and open-source front-end
        JavaScript library for building user interfaces based on components.
      </p>
      <p>
        You can find the React doc at https://react.dev/
      </p>
    </div>
  );
}

export default App;

