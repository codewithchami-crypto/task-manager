import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, deleteTask, toggleTask } from "../features/tasks/taskSlice";

export const Home = () => {
    const todoItems = useSelector((state) => state.todos.items);

    const [inputValue, setInputValue] = useState("");
    const dispatch = useDispatch();

    const handlSubmit = () => {
        if (inputValue.trim() !== '') {
            dispatch(addTask(inputValue));
            setInputValue("");
        }
    }
    return (
        <>
            <div className="">
                {todoItems.map((todo) => (
                    <div key={todo.id}
                        className={`flex items-center justify-between p-4 border-b border-gray-300 ${todo.completed
                            ? "bg-gray-100"
                            : "bg-white"
                            }`}
                    >

                        <span>{todo.completed && <span>&#9989;</span>} {todo.title}</span>
                        <button
                            className="bg-red-600 text-white py-2 px-4"
                            onClick={() => dispatch(deleteTask(todo.id))}>Delete</button>
                        <button
                            className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                            onClick={() => dispatch(toggleTask(todo.id))}>Complete</button>
                    </div>
                ))
                }
            </div>
            <div className="p-4">
                <input
                    className="border border-gray-300 rounded px-4 py-2 mr-2"
                    name="Items"
                    type="text"
                    value={inputValue}
                    placeholder="Enter a task"
                    onChange={(e) => setInputValue(e.target.value)}
                />
                <button
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                    onClick={handlSubmit}>Add Task</button>
            </div>
        </>
    )

}