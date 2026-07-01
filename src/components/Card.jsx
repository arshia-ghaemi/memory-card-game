function Card({ cards, handleCardClick }) {
  return (
    <div className="cards-grid">
      {cards.map((item) => (
        <CreatCard
          key={item.id}
          item={item}
          handleCardClick={handleCardClick}
        />
      ))}
    </div>
  );
}

function CreatCard({ item, handleCardClick }) {
  return (
    <div
      className={`card ${item.isFlipped ? "flipped" : null} ${item.isMatch ? "matched" : null}`}
      onClick={() => handleCardClick(item)}
    >
      <div className="card-front">?</div>
      <div className="card-back">{item.value}</div>
    </div>
  );
}

export default Card;
