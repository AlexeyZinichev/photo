import { PreviewItem } from "./PreviewItem.js";
import "./index.css";

export const PreviewGrid = ({ items, onRemove }) => {
  return (
    <div className="preview-grid">
      {items.map((item) => (
        <PreviewItem
          key={item.id}
          id={item.id}
          name={item.name}
          src={item.src}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
};
