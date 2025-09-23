"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addTodo } from "@/api/todos";

export default function TodoForm() {
  const [title, setTitle] = useState("");
  const queryClient = useQueryClient();

  const { mutate: mutateAddTodo, isPending: isAdding } = useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      setTitle("");
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
    onError: () => {
      alert("할 일을 추가하는데 실패했습니다.");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    mutateAddTodo({ title: trimmed, completed: false });
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="할 일을 입력하세요"
        className="flex-1 border rounded px-3 py-2"
        disabled={isAdding}
      />
      <button
        type="submit"
        disabled={isAdding}
        className="px-4 py-2 rounded bg-blue-500 text-white disabled:opacity-60"
      >
        {isAdding ? "추가중..." : "추가"}
      </button>
    </form>
  );
}