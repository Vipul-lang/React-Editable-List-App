import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [text, setText] = useState("");
  const [texts, setTexts] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  function handleAdd() {
    if (text.trim() === "") {
      alert("Please some text");
      return;
    } else if (editingIndex != null) {
      const updatedText = [...texts];
      updatedText[editingIndex] = text;
      setTexts(updatedText);
      setEditingIndex(null);
    } else {
      setTexts([...texts, text]);
    }
    setText("");
  }

  function handleEdit(index) {
    setText(texts[index]); //fill input box
    setEditingIndex(index); //set mode edit
  }

  function handleDelete(index) {
    const updatedTexts = texts.filter((_, i) => i !== index);
    setTexts(updatedTexts);

    if (editingIndex === index) {
      setText("");
      setEditingIndex(null);
    }
  }

  return (
    <div className="max-w-xl mx-auto mt-10 p-4">
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Please some text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button onClick={handleAdd}>Add</button>
      </div>
      {texts.map((text, index) => (
        <li key={index} className="flex items-center justify-between bg-gray-100 p-2 rounded-md">
          <span className="flex-1">{text}</span>
          <div className="flex gap-2">
            <button onClick={() => handleEdit(index)}>Update</button>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </div>
        </li>
      ))}
    </div>
  );
};

export default App;
