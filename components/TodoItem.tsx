"use client";

type Todo = {
  id: string;
  text: string;
  done: boolean;
};

type Props = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <li className="group flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-stone-50 transition-colors duration-150">
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        aria-checked={todo.done}
        role="checkbox"
        className="shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200
          border-stone-300 hover:border-stone-500
          data-[done=true]:bg-stone-800 data-[done=true]:border-stone-800"
        data-done={todo.done}
      >
        {todo.done && (
          <svg
            className="w-2.5 h-2.5 text-white"
            fill="none"
            viewBox="0 0 10 8"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path d="M1 4l3 3 5-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {/* Text */}
      <span
        className={`flex-1 text-sm leading-relaxed transition-all duration-200 ${
          todo.done ? "line-through text-stone-300" : "text-stone-700"
        }`}
      >
        {todo.text}
      </span>

      {/* Delete */}
      <button
        onClick={() => onDelete(todo.id)}
        aria-label="Delete"
        className="shrink-0 opacity-0 group-hover:opacity-100 text-stone-300 hover:text-stone-500 transition-all duration-150"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth={1.5}>
          <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
        </svg>
      </button>
    </li>
  );
}
