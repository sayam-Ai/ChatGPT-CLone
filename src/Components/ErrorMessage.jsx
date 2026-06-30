const ErrorMessage = ({ error }) => {
  if (!error) return null;

  return (
    <div
      style={{
        backgroundColor: "#ff4d4f",
        color: "white",
        padding: "10px",
        borderRadius: "8px",
        marginTop: "10px",
      }}
    >
      {error}
    </div>
  );
};

export default ErrorMessage;
