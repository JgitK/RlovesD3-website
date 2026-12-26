import Rectangle from "./Rectangle.jsx"

const Barplot = ({ data, color }) => {

//     const dataAvg = (data) => {
//     return(
//     data.reduce((sum, currentValue) => sum + currentValue) / data.length
//     )
//   };

//     const avg = dataAvg(data);

    return(
        <div>
            {data.map((n, i) => {
                return(
                    <Rectangle 
                    key = {i}
                    color = {color}
                    size = {n}
                    />
                )
            })
        }
        </div>
    )
}

export default Barplot