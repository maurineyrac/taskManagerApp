import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { Textarea } from "../ui/textarea";

export function TaskList({ tasks, onEdit, onDelete, lang, translations }) {
  const [editId, setEditId] = useState(null);
  const [taskText, setTaskText] = useState("");
  const translateLang = translations[lang];
  const handleEdit = (task) => {
    setEditId(task.id);
    setTaskText(task.text);
  };

  const handleSave = () => {
    onEdit(editId, taskText);
    setEditId(null);
    setTaskText("");
  };

  return (
    <>
      {tasks.map((task) => (
        <div
          key={task.id}
          className="dark:bg-input/30 sm:flex items-center border p-2 rounded-md mb-2 gap-2"
        >
          {editId === task.id ? (
            <Textarea
              value={taskText}
              onChange={(e) => setTaskText(e.target.value)}
              className="flex-1"
            />
          ) : (
            <div className="max-w-2xs wrap-break-word flex-1">{task.text}</div>
          )}
          {editId === task.id ? (
            <Button
              size="sm"
              onClick={handleSave}
              className="flex gap-1 items-center  mt-2 sm:mt-0"
            >
              <Pencil size={16} /> {translateLang.save}
            </Button>
          ) : (
            <>
              <Button
                size="sm"
                onClick={() => handleEdit(task)}
                className="flex gap-1 items-center mt-2 sm:mt-0"
              >
                <Pencil size={16} /> {translateLang.edit}
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => onDelete(task.id)}
                className="flex gap-1 items-center bg-red-600 hover:bg-red-500 text-white mt-2 sm:mt-0"
              >
                <Trash2 size={16} /> {translateLang.delete}
              </Button>
            </>
          )}
        </div>
      ))}
    </>
  );
}
