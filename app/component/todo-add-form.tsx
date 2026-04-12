'use client'

import React, { useState } from 'react'
import { useTodoTask } from '../lib/todo-store';

const TodoAddForm = () => {
    const [newTask, setNewTask] = useState("");
    const addTask = useTodoTask((state) => state.addTask)
    const handelSubmit = () => {
        if (newTask.trim() != "") {
            addTask(newTask);
            setNewTask('')
        }
    }
    return (
        <div className="flex gap-2 px-3">
            <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Add a new task"
                className="border border-gray-300 rounded-l px-4 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button onClick={handelSubmit} className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
                +
            </button>
        </div>
    )
}

export default TodoAddForm