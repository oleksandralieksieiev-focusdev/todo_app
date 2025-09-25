import { useState } from "react";

export default function TodoForm({ onAdd}:{onAdd: (text:string)=>void}) {
  const [value, setValue] = useState("");

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      const text = value.trim();
      if (!text) return;
      onAdd(text);
      setValue("");
    }} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Add a task"
        style={{ flex: 1, padding: "8px 10px" }}
      />
      <button type="submit">Add</button>
    </form>
  );
}
