function Reports() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Library Reports</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2,1fr)",
        gap: "20px",
        marginTop: "20px"
      }}>

        <div style={boxStyle}>
          <h3>Total Books</h3>
          <p>120</p>
        </div>

        <div style={boxStyle}>
          <h3>Total Users</h3>
          <p>50</p>
        </div>

        <div style={boxStyle}>
          <h3>Issued Books</h3>
          <p>20</p>
        </div>

        <div style={boxStyle}>
          <h3>Returned Books</h3>
          <p>15</p>
        </div>

        <div style={boxStyle}>
          <h3>Total Fine</h3>
          <p>₹250</p>
        </div>

      </div>
    </div>
  );
}

const boxStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)"
};

export default Reports;