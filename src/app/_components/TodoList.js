"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchTodos } from "@/api/todos";

export default function TodoList() {
  const {
    data: todos = [],
    isPending,
    error,
  } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });

  if (isPending) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">로딩 중...</div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 text-center text-red-500">
        {String(error?.message || error)}
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {todos.map((t) => (
        <li key={t.id} className="p-3 rounded border bg-white">
          {t.title}
        </li>
      ))}
    </ul>
  );
}