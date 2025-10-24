import { useState } from "react";
import Form from "./form";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, complete, edittodo, cleartodo, clearcomplet, deleteTodo, deleteTodocomplet} from "./slice";
import EditForm from "./edit";


function App() {
  const [show, stshow] = useState(false);
  const [edittodo, setedittodo] = useState(null);
  const list = useSelector((state) => state.todo.todos);
  const comp = useSelector((state) => state.todo.complet);
  const dis = useDispatch();

  const editt = (todo) => {
    setedittodo(todo);
  };

  return (
    <div>
      <Form show={show} onclose={() => stshow(false)} />
      {edittodo && (
        <EditForm show={edittodo} onClose={() => setedittodo(null)} iid={edittodo.id} ta={edittodo.description} ti={edittodo.title} />
      )}

      <button className="button edit" onClick={() => stshow(true)}> add task</button>

      <div>
        <h2>todo list</h2>
        <button className="button delete" onClick={() => dis(cleartodo())}>clear todo</button>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>task</th>
              <th>edit</th>
              <th>complete</th>
              <th>delete</th>
            </tr>
          </thead>
          {list.map((e) => (
            <tr key={e.id}>
              <td>{e.title}</td>
              <td>{e.description}</td>
              <td>
                <button
                  className="button edit"
                  onClick={() => editt(e)}
                >
                  edit
                </button>
              </td>
              <td>
                <button className="button edit"
                
                onClick={() => dis(complete({ id: e.id }))}>
                  complete
                </button>
              </td>
              <td>
                <button className="button delete"
                onClick={() => dis(deleteTodo({ id: e.id }))}>
                  delete
                </button>
              </td>
            </tr>
          ))}
        </table>
      </div>

      <div style={{ height: "300px", width: "100vh" }}></div>

      <div>
        <h2>completed task</h2>
        <button className="button delete" onClick={() => dis(clearcomplet())}>clear completed</button>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>task</th>
              <th>delete</th>
            </tr>
          </thead>
          {comp.map((e) => (
            <tr key={e.id}>
              <td>{e.title}</td>
              <td>{e.description}</td>

              <td>
                <button className="button delete"
                onClick={() => dis( deleteTodocomplet({ id: e.id }))}>
                  delete
                </button>
              </td>
            </tr>
          ))}
        </table>
      </div>
    </div>
  );
}

export default App;
