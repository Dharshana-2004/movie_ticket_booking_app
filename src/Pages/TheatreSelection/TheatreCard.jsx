import "./TheatreSelection.css";

function TheatreCard({ theatre, selectedDate, onSelectShow }) {
  return (
    <div className="theatre-card">
      <div className="theatre-info">
        <h3>{theatre.name}</h3>
        <p className="theatre-location">{theatre.location}</p>
        <div className="theatre-amenities">
          {theatre.amenities.map((a) => (
            <span key={a} className="amenity-tag">{a}</span>
          ))}
        </div>
        <span className="theatre-rating">⭐ {theatre.rating}</span>
      </div>

      <div className="show-timings">
        {theatre.shows.map((show) => (
          <button
            key={show.id}
            className="show-pill"
            onClick={() =>
              onSelectShow({
                theatreId: theatre.id,
                theatreName: theatre.name,
                showId: show.id,
                time: show.time,
                type: show.type,
                price: show.price,
                date: selectedDate,
              })
            }
          >
            <span>{show.time}</span>
            <small>{show.type}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

export default TheatreCard;