import Barplot from "./Barplot.jsx";

const App = () => {

  const data = [43, 74, 79, 89, 98]

  return (
    <div>
      <h1>Component Composition</h1>
      <p>Each rectangle below is a reusable component.</p>
      <div>
        <Barplot data = {data}/>
      </div>
    </div>
  );
};

export default App;
