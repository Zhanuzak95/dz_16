import "./BoardCard.scss";

function BoardCard({ board }) {
  return (
    <div className="board-card">
      <div>
        <h3 className="board-card__title">{board.title}</h3>
        <p className="board-card__description">{board.description}</p>
        <p className="board-card__date">
          Дата: {board.createdAt}
        </p>
      </div>
    </div>
  );
}

export default BoardCard;
