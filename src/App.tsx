import { useEffect, useState } from "react";
import "./App.css";
import { Movies } from "./components/Movies";
import { films } from "./interfaces";

function App() {
  const [values, setValues] = useState<films[]>([]);
  useEffect(() => {
    async function getData() {
      try {
        const res = await fetch(`https://api.tvmaze.com/shows?page=2`);
        const data: films[] = await res.json();
        setValues(data);
      } catch (error) {
        console.error(error);
      }
    }

    getData();
  }, []);
  return (
    <>
      <div>
        <Movies values={values} />
      </div>
    </>
  );
}

export default App;
