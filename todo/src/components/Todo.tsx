import { Button, TextField } from "@mui/material";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, editTodo, toggleStatus } from "../redux/todoSlice";
import type { RootState } from "../redux/store";

const Todo = () => {
  const [text, setText] = useState<string>("");
  const [editText, setEditText] = useState<string>("");
  const [editid, setEditId] = useState<number | null>(null);

  const todos = useSelector((state: RootState) => state.Todo.list);
  const dispatch = useDispatch();


  ////Addtasts
  const AddTasks = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.preventDefault();
    if (text.trim() === "") {
      alert("Please enter a valid todo");
      return;
    }
    dispatch(addTodo(text.trim()));
    setText(""); // clear input after adding
  };


  ////edit function
  const handleChangeEditText = (id: number, currentText: string) => {
    setEditId(id);
    setEditText(currentText);
  };

  const handleEditSave = (id: number) => {
    if (editText.trim() !== "") {
      dispatch(editTodo({ id, text: editText.trim() }));
    }
    setEditId(null);
    setEditText("");
  };

  const handleCancel = () => {
    setEditId(null);
    setEditText("");
  };



////status change 

  const handleStatus = (id: number) => {
    dispatch(toggleStatus({ id }));
  };

  return (
    <div className="px-4 py-6">
      <h1 className="text-2xl font-bold text-center mb-6">TODO APP</h1>
      <p className="text-center p-5">Using ReactJs , tawilwind , Redux Toolkit , Typescript</p>

      <div className="rounded-md flex flex-col sm:flex-row sm:justify-around items-center gap-4 border border-gray-300 max-w-[90%] sm:max-w-[80%] h-auto sm:h-[120px] mx-auto p-4">
        <TextField
          onChange={(e) => setText(e.target.value)}
          value={text}
          label="Add Tasks"
          sx={{
            '& .MuiOutlinedInput-root': {
              '&.Mui-focused fieldset': {
                borderColor: 'gray',
              },
            },
          }}
          className="rounded-md w-full sm:w-[60%] border-2 border-gray-400 outline-none"
        />

        <Button
          onClick={AddTasks}
          sx={{
            backgroundColor: '#16a3b7',
            ":hover": {
              backgroundColor: '#87d9e1',
              transitionDuration: '500ms',
            },
          }}
          className="rounded-md text-white font-bold w-full sm:w-[30%] h-[40px]"
          variant="contained"
        >
          Add Tasks
        </Button>
      </div>

      <div>
        {todos.map((todo, index) => (
          <div
            key={index}
            className="rounded-lg border border-gray-800 max-w-[90%] sm:max-w-[80%] mx-auto mt-6 p-2"
          >
            <div className="flex justify-between items-center">
              <p className="text-gray-800 font-bold text-[1.1rem]">
                <span
                  style={{
                    textDecoration: todo.completed ? 'line-through' : 'none',
                  }}
                >
                  {editid === todo.id ? (
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="text-black  rounded border-2"
                    />
                  ) : (
                    todo.text
                  )}
                </span>
              </p>

              <div className="flex gap-2">
                {editid === todo.id ? (
                  <>
                    <button
                      onClick={() => handleEditSave(todo.id)}
                      className="text-white bg-green-600 px-2 rounded hover:bg-green-700 transition"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="text-white bg-gray-600 px-2 rounded hover:bg-gray-700 transition"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => handleStatus(todo.id)}
                      className="text-white bg-green-600 px-3 py-1 rounded hover:bg-green-700 transition"
                    >
                      ✓
                    </button>
                    <button
                      onClick={() => dispatch(deleteTodo(todo.id))}
                      className="text-white bg-red-600 px-3 py-1 rounded hover:bg-red-700 transition"
                    >
                      X
                    </button>
                    <button
                      onClick={() => handleChangeEditText(todo.id, todo.text)}
                      className="text-white bg-blue-600 px-2 rounded hover:bg-blue-700 transition"
                    >
                      Edit
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todo;
