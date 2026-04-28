"use client";

import { useState, useCallback } from "react";
import type { Lang } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import TodoInput from "./TodoInput";
import TodoItem from "./TodoItem";

type Todo = {
  id: string;
  text: string;
  done: boolean;
};

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [lang, setLang] = useState<Lang>("ja");
  const tx = t(lang);

  const addTodo = useCallback((text: string) => {
    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text, done: false },
    ]);
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo))
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div className="min-h-screen flex items-start justify-center pt-24 px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="flex items-baseline justify-between mb-10">
          <h1 className="text-3xl font-light tracking-tight text-stone-800">
            {tx.title}
          </h1>
          <button
            onClick={() => setLang((l) => (l === "ja" ? "en" : "ja"))}
            className="text-xs text-stone-400 hover:text-stone-600 transition-colors duration-200 font-medium tracking-widest uppercase"
            aria-label="Toggle language"
          >
            {tx.langLabel}
          </button>
        </div>

        {/* Input */}
        <TodoInput onAdd={addTodo} placeholder={tx.placeholder} addLabel={tx.add} />

        {/* List */}
        <ul className="mt-6 space-y-1">
          {todos.length === 0 ? (
            <li className="text-center text-stone-300 text-sm py-12 tracking-wide">
              {tx.empty}
            </li>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))
          )}
        </ul>

        {/* Footer count */}
        {todos.length > 0 && (
          <p className="text-xs text-stone-300 mt-8 text-right tracking-wide">
            {tx.itemsLeft(remaining)}
          </p>
        )}
      </div>
    </div>
  );
}
