import React from "react";
import Barplot from "./Barplot.jsx"

const App = () => {

    const data = [240, 69, 34, 20, 101];

    return(
        <div>
        <Barplot data={data} color = "black" />
        <Barplot data={data} color = "yellow" />
        <Barplot data={data} color = "green" />
        </div>
    )
}

export default App
