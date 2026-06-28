import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DateSelector from "./DateSelector";
import TheatreCard from "./TheatreCard";
import { getTheatresByMovie } from "../../Services/theatreData";
import "./TheatreSelection.css";

function TheatreSelection() {
  const location = useLocation();
  const navigate = useNavigate();

  // Movie data passed from Member 2's MovieDetails page via navigate(state)
  const movie = location.state?.movie || {
    title: "Selected Movie",
    poster: null,
  };

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const theatres = getTheatresByMovie(movie.id);

  const handleSelectShow = (showData) => {
    navigate("/seat-selection", {
      state: {
        movie,
        ...showData,
      },
    });
  };

  return (
    <div className="theatre-selection-page">
      <div className="movie-strip">
        {movie.poster && <img src={movie.poster} alt={movie.title} />}
        <div>
          <h2>{movie.title}</h2>
          <p>Select date, theatre & show timing</p>
        </div>
      </div>

      <DateSelector selectedDate={selectedDate} onSelectDate={setSelectedDate} />

      <div className="theatre-list">
        {theatres.length === 0 ? (
          <p className="no-theatres">No theatres available for this movie.</p>
        ) : (
          theatres.map((theatre) => (
            <TheatreCard
              key={theatre.id}
              theatre={theatre}
              selectedDate={selectedDate}
              onSelectShow={handleSelectShow}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default TheatreSelection;