import React from 'react'
import { useTodoTask } from '../lib/todo-store'

const TaskState = () => {
    const getTaskState = useTodoTask((state) => state.getTaskState);

    const state = getTaskState();
    return (
        <div className='flex gap-3 mt-3 text-center justify-center'>
            <span className='text-gray-900 text-sm'>
                Total:{state.total}
            </span>
            <span className='text-gray-900 text-sm'>
                active:{state.active}
            </span>
            <span className='text-gray-900 text-sm'>
                complated:{state.complated}
            </span>
        </div>
    )
}

export default TaskState