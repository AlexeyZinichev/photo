import "./index.css";

export const PreviewItem = ({ id, name, src, onRemove }) => {
  return (
    <div className="preview-item">
      <button
        className="remove-btn"
        onClick={(evt) => {
          evt.stopPropagation();
          onRemove(id);
        }}
        aria-label={`Удалить ${name}`}
      >
        ×
      </button>
      <img src={src} alt={name} className="preview-img" />
    </div>
  );
};
