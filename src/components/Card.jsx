function Card({ cards, cols, handleCardClick }) {
  return (
    <div
      className="cards-grid"
      style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
    >
      {cards.map((item) => (
        <CardItem
          key={item.id}
          item={item}
          handleCardClick={handleCardClick}
        />
      ))}
    </div>
  );
}

function CardItem({ item, handleCardClick }) {
  const classes = ["card"];
  if (item.isFlipped) classes.push("flipped");
  if (item.isMatch) classes.push("matched");

  return (
    <div className={classes.join(" ")} onClick={() => handleCardClick(item)}>
      <div className="card-front">?</div>
      <div className="card-back">{item.value}</div>
    </div>
  );
}

export default Card;
