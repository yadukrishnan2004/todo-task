import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { edittodo } from "./slice";
import './index.css';

function EditForm({ iid, ta, ti, onClose, show }) {
  const [description, setDescription] = useState(ta);
  const [title, setTitle] = useState(ti);
  const [id, setId] = useState(iid);
  const dis = useDispatch();
  if (!show) {
    return null;
  }

  return (
    <div
      style={{
        position: "fixed",

        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10,
      }}
      onClick={onClose}
    >
      <div onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2 style={{ margin: 0 }}>Edit Task</h2>

        </div>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Edit title"

        />

        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Edit task"
        />

        <div
        >
          <button className="button delete"
            onClick={onClose}

          >
            Cancel
          </button>
          <button
            className="button edit"
          
            onClick={() => {
              dis(edittodo({ id: id, description: description, title: title }));
              onClose();
            }}
        
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditForm;
