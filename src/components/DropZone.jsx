import "./DropZone.css";

export const DropZone = ({ onClick }) => {
  return (
    <div className="drop-zone" onClick={onClick}>
      Click to select
    </div>
  );
};
