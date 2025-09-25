import { useState } from "react";
import type { Todo } from "../Todo";

function TodoItem({ item, onToggle, onEdit, onDelete }:
                  {
  item: Todo,
  onToggle: (id:number)=>void,
  onEdit: (id: number, text:string)=>void,
  onDelete: (id:number)=>void
}
                 ) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(item.text);

  const save = () => {
    const t = text.trim();
    if (!t) return;
    onEdit(item.id, t);
    setEditing(false);
  };

  return (
    <li style={{
      display: "flex",
      alignItems: "center",
      gap: 8,
      padding: "8px 0",
      borderBottom: "1px solid #eee"
    }}>
      <input
        type="checkbox"
        checked={item.completed}
        onChange={() => onToggle(item.id)}
      />
      {editing ? (
        <>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && save()}
            style={{ flex: 1, padding: "6px 8px" }}
          />
          <button onClick={save}>Save</button>
          <button onClick={() => { setEditing(false); setText(item.text); }}>Cancel</button>
        </>
      ) : (
        <>
          <span style={{
            flex: 1,
            textDecoration: item.completed ? "line-through" : "none",
            color: item.completed ? "#666" : "inherit"
          }}>{item.text}</span>
          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={() => onDelete(item.id)}>Delete</button>
        </>
      )}
    </li>
  );
}

export default function TodoList({ todos, onToggle, onEdit, onDelete }: {
  todos: Todo[],
  onToggle: (id:number)=>void,
  onEdit: (id: number, text:string)=>void,
  onDelete: (id:number)=>void
}
) {
  if (!todos.length) return <p>No tasks yet.</p>;

  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {todos.map((t) => (
        <TodoItem
          key={t.id}
          item={t}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
