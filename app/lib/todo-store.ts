import { create } from "zustand";
import { ToDo } from "../type/todo-type";
interface TodoStore {
    todos: ToDo[],
    addTask: (text: string) => void,
    toggleTask: (id: string) => void,
    removeTask: (id: string) => void,
    editeTask: (id: string, title: string) => void,
    getTaskState: () => {
        total: number,
        active: number,
        complated: number,
    }

}

export const useTodoTask = create<TodoStore>((set, get) => ({
    todos: [
        {
            id: "1",
            createdAt: new Date(),
            isComplated: true,
            title: "is React  fsdfdfgsdfgsdfg"
        },
        {
            id: "2",
            createdAt: new Date(),
            isComplated: false,
            title: "is Angular"
        }
    ],
    addTask: (text) => {
        set((state) => ({
            todos: [
                ...state.todos,
                {
                    createdAt: new Date(),
                    id: Date.now().toString(),
                    isComplated: false,
                    title: text
                }
            ]
        }))
    },
    toggleTask: (id) => {
        set((state) => (
            {
                todos: state.todos.map(todo => {
                    return todo.id === id ? { ...todo, isComplated: !todo.isComplated } : todo
                })
            }
        ))

    },
    removeTask: (id) => {
        set((state) => (
            {
                todos: state.todos.filter(f => f.id != id)
            }
        ))
    },
    editeTask: (id, title) => {
        set((state) => ({
            todos: state.todos.map((item) => (
                item.id === id ? { ...item, title: title } : item
            ))
        }

        ))
    },
    getTaskState: () => {
        const { todos } = get()
        return {
            total: todos.length,
            active: todos.filter(f => !f.isComplated).length,
            complated: todos.filter(f => f.isComplated).length,
        }
    }
}))