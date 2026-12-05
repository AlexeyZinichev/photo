import { useRef } from "react";
import { usePhotoManager } from "../hooks/usePhotoManager.js";
import { DropZone } from "./DropZone.js";
import { PreviewGrid } from "./PreviewGrid.js";
import "./PhotoManager.css";

export const PhotoManager = () => {
  const inputRef = useRef(null);
  const { items, handleSelect, removeItem } = usePhotoManager();

  return (
    <div className="photo-manager">
      <DropZone onClick={() => inputRef.current.click()} />

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="file-input"
        onChange={handleSelect}
      />

      <PreviewGrid items={items} onRemove={removeItem} />
    </div>
  );
};
