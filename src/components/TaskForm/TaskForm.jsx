import React, { useState } from "react";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";

export function TaskForm({ onAdd, lang, translations }) {
  const [taskText, setTaskText] = useState("");
  const translateLang = translations[lang];

  const handleSubmit = () => {
    if (!taskText.trim()) return;
    onAdd(taskText);
    setTaskText("");
  };

  return (
    <div className="mb-3">
      <Textarea
        placeholder={translateLang.placeholderTask || "Nueva tarea..."}
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
      />
      <Button className="mt-2 w-full" onClick={handleSubmit}>
        <Plus size={16} className="mr-1" /> {translateLang.addTask}
      </Button>
    </div>
  );
}
