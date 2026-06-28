import { useLocation } from "react-router-dom";

function SeatSelection() {
  const { state } = useLocation();

  if (!state) return <p>No show selected.</p>;

  return (
    <div style={{ padding: 24 }}>
      <h2>Seat Selection (Member 4's module)</h2>
      <p><strong>Movie:</strong> {state.movie?.title}</p>
      <p><strong>Theatre:</strong> {state.theatreName}</p>
      <p><strong>Time:</strong> {state.time} ({state.type})</p>
      <p><strong>Date:</strong> {state.date}</p>
      <p><strong>Price:</strong> ₹{state.price}</p>
    </div>
  );
}

export default SeatSelection;