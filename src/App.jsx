import { useEffect, useState } from "react";
import "./App.css";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

function App() {
  const [state, setState] = useState("osaragi");

  const toggleAttribute = () => {
    if (state === "osaragi") {
      setState("kindaka");
    } else {
      setState("osaragi");
    }

    document.body.setAttribute("data-shishiba", state); // body is outside the react app so needs standard js API and this DOM not managed by react.
  };

  useEffect(() => {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === "attributes" &&
          mutation.attributeName === "data-shishiba"
        ) {
          console.log(
            "%cHello",
            "color: green; background: yellow; font-size: 30px"
          );
        }
      });
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-shishiba"],
    });

    // was testing without the initial state and the cleanup function and it sees a memory leak.
    // each time it renders, it starts a new observer without disconnecting previous one
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={toggleAttribute}>Toggle Attribute</button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
