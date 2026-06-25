import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../features/tasks/taskSlice";

export const Home = () => {

    const [task, setTask] = useState("");
    const dispatch = useDispatch();
    const handlSubmit = () => {
        if (task.trim() !== '') {
            dispatch(addTask(task));
            setTask("");
        }
    }
    return (
        <div className="p-4">
            <input
                className="border border-gray-300 rounded px-4 py-2 mr-2"
                name="task"
                type="text"
                value={task}
                placeholder="Enter a task"
                onChange={(e) => setTask(e.target.value)}
            />
            <button
                className="bg-blue-600 text-white px-4 py-2 rounded"
                onClick={handlSubmit}>Add Task</button>
        </div>
    )

}