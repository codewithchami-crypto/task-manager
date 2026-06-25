import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask } from "../features/tasks/taskSlice";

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
            <div className="p-4">
                {todoItems.map((todo) => (
                    <div key={todo.id}>{todo.title}</div>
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