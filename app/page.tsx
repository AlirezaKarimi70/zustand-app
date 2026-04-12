'use client'
import Image from "next/image";
import TodoAddForm from "./component/todo-add-form";
import TaskState from "./component/task-state";
import { ToDo } from "./type/todo-type";
import ItemTask from "./component/item-task";
import { useTodoTask } from "./lib/todo-store";

export default function Home() {
  const todos = useTodoTask((state) => state.todos)
  return (
    <>
      <div className="mt-3 w-full py-5">
        <h5 className="text-gray-700 text-2xl text-center font-bold">
          To Do App
        </h5>
        <TodoAddForm />
        <TaskState />
        <div className="flex flex-col space-y-3">
          {
            todos.map((item) => (
              <div key={item.id} className={`border rounded-2xl bg-white p-3 ${item.isComplated ? 'border-green-400' : 'border-amber-200'}`}>
                <ItemTask item={item} />
              </div>
            ))
          }
        </div>
      </div>

    </>
  );
}
