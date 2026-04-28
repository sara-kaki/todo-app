"use client";

import { useState, type KeyboardEvent } from "react";

type Props = {
  onAdd: (text: string) => void;
  placeholder: string;
  addLabel: string;
};

export default function TodoInput({ onAdd, placeholder, addLabel }: Props) {
  const [value, setValue] = useState("");

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue("");
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") submit();
  };

  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKey}
        placeholder={placeholder}
        className="
          flex-1 bg-white border border-stone-200 rounded-xl px-4 py-3
          text-sm text-stone-700 placeholder-stone-300
          outline-none focus:border-stone-400 focus:ring-0
          transition-colors duration-200
        "
      />
      <button
        onClick={submit}
        disabled={!value.trim()}
        className="
          px-5 py-3 bg-stone-800 text-white text-sm font-medium rounded-xl
          hover:bg-stone-700 active:bg-stone-900
          disabled:opacity-30 disabled:cursor-not-allowed
          transition-colors duration-200 shrink-0
        "
      >
        {addLabel}
      </button>
    </div>
  );
}
