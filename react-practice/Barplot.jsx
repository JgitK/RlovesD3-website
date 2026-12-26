import Rectangle from "./Rectangle.jsx"

const dataAvg = (data) => {
    return(
    data.reduce((sum, currentValue) => sum + currentValue) / data.length
    )
  }

const Barplot = ({ data }) => {

    const avg = dataAvg(data);

    return(
        <div>
            {data.map((n, i) => {
                return(
                <Rectangle 
                key={i} 
                size = {n} 
                color = {n > avg ? "blue" : "grey"}
                />
                )
            })
        }
        </div>
    )
}

export default Barplot