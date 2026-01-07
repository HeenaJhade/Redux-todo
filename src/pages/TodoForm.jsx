import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, removeTodo,updateTodo } from "../redux/slices/todoSlice";

function TodoForm() {
const [editingId, setEditingId] = useState(null);
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos.todo);

  const handleAdd = () => {
    if (text.trim() === "") return;
    if (editingId) {
      dispatch(updateTodo({ id: editingId, text }));
      setEditingId(null);
    } else {
      dispatch(addTodo(text));
    }
  
    setText("");
  };

  const handleEdit=(item)=>{
    setText(item.text);
    setEditingId(item.id);
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Todo List
        </h2>

        {/* Input */}
        <div className="flex gap-2 mb-4">
          <input
            placeholder="Enter todo"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleAdd}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            {editingId ? "Update" : "Add"}
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-3">
          {todos.length === 0 && (
            <p className="text-center text-gray-500">
              No todos yet. Add one!
            </p>
          )}

          {todos.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center bg-gray-50 border border-gray-200 rounded px-3 py-2"
            >
              <span className="text-gray-800">{item.text}</span>

              <button
                onClick={() => dispatch(removeTodo(item.id))}
                className="text-red-500 hover:text-red-700 transition"
              >
                ❌
              </button>
              <button
                onClick={() => handleEdit(item)}
                className="text-green-500 hover:text-green-700 transition"
              >
                update
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TodoForm;
