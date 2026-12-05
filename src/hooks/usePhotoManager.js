// hooks/usePhotoManager.js
import { useState } from "react";
import { fileToDataUrl } from "../utils/fileToDataUrl.js";

export const usePhotoManager = () => {
  const [items, setItems] = useState([]);

  const handleSelect = async (evt) => {
    const files = [...evt.target.files];
    if (files.length === 0) return;

    const urls = await Promise.all(files.map((f) => fileToDataUrl(f)));

    setItems((prev) => [
      ...prev,
      ...files.map((f, i) => ({
        id: crypto.randomUUID(),
        name: f.name,
        src: urls[i],
      })),
    ]);

    evt.target.value = "";
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return { items, handleSelect, removeItem };
};
