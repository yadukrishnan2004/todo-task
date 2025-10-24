import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "./slice";

function Form({ show, onclose }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const dis = useDispatch();

  if (!show) {
    return null;
  }

  const handleSubmit = () => {
    if (title.trim()) {
      dis(addTodo({ description: desc, title: title }));
      setTitle("");
      onclose();
    }
  };

  return (
    <div className="modal">
      <div>
        <div>
          <div>
            <input type="text"  placeholder="title" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div>
            <input type="text" placeholder="description" value={desc} onChange={(e) => setDesc(e.target.value)}/>
          </div>
        </div>
        <div>
          <button className="button edit" onClick={handleSubmit}>add</button>
          <button className="button delete" onClick={onclose}>cancel</button>
        </div>
      </div>
    </div>
  );
}

export default Form;
