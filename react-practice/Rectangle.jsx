const Rectangle = ({color, size}) => {
  return (
    <div
      style={{
        width: size,
        height: "60px",
        backgroundColor: color,
        borderRadius: 4,
        margin: 4,
      }}
    />
  );
};

export default Rectangle
