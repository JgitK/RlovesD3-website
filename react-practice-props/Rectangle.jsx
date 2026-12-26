
const Rectangle = ({color, size }) => {
    return(
        <div style={{
            height: "20px",
            width: size,
            backgroundColor: color,
            borderRadius: "10px"
        }}
        />
    )
}

export default Rectangle