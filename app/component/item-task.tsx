import React, { useState } from 'react'
import { ToDo } from '../type/todo-type'
import { useTodoTask } from '../lib/todo-store'

const ItemTask = ({ item }: { item: ToDo }) => {
    const toggleTask = useTodoTask((state) => state.toggleTask);
    const removeTask = useTodoTask((state) => state.removeTask);
    const editeTask = useTodoTask((state) => state.editeTask);
    const [isEdting, setIsEdting] = useState(false);
    const [title, setTitle] = useState(item.title);
    const handelSave = () => {
        if (title.trim()) {
            setIsEdting(false);
            editeTask(item.id, title);
            setTitle('')
        }
    }
    return (
        <div className='flex items-center gap-2'>
            <input type='checkbox' checked={item.isComplated} onChange={() => { toggleTask(item.id) }} />
            <div className='flex-1'>
                {
                    isEdting ? (
                        <input className='w-full border rounded-2xl' value={title} onChange={(e) => setTitle(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" ? handelSave() : setTitle}
                        />

                    ) : (
                        <span className={`${item.isComplated ? 'text-green-500 line-through' : 'text-gray-900'}`}>
                            {item.title}
                        </span>
                    )
                }


            </div>
            <div className='flex gap-2'>
                <button className='py-2 px-3 bg-amber-600 rounded-2xl' onClick={() => removeTask(item.id)}>
                    Remove
                </button>
                <button className='py-2 px-3 bg-blue-400 rounded-2xl' onClick={() => { setIsEdting(true) }}>
                    Edite
                </button>
            </div>
        </div>
    )
}

export default ItemTask