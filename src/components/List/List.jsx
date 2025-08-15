import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Trash2 } from "lucide-react";
import { TaskForm } from "../TaskForm/TaskForm";
import { TaskList } from "../TaskList/TaskList";

export default function List({
  lang,
  list,
  onUpdateTasks,
  onDeleteList,
  translations,
}) {
  const addTask = (text) => {
    if (!text.trim()) return;
    onUpdateTasks([...list.tasks, { id: Date.now(), text }]);
  };

  const deleteTask = (id) => {
    onUpdateTasks(list.tasks.filter((task) => task.id !== id));
  };

  const editTask = (id, newText) => {
    onUpdateTasks(
      list.tasks.map((task) =>
        task.id === id ? { ...task, text: newText } : task
      )
    );
  };

  return (
    <Card className="w-full max-w-2xs sm:max-w-sm flex-shrink-0">
      <CardHeader className="flex justify-between items-center">
        <CardTitle>{list.name}</CardTitle>
        <Button size="sm" variant="destructive" onClick={onDeleteList}>
          <Trash2 size={16} />
        </Button>
      </CardHeader>
      <CardContent>
        <TaskForm onAdd={addTask} lang={lang} translations={translations} />
        <TaskList
          tasks={list.tasks}
          onEdit={editTask}
          onDelete={deleteTask}
          lang={lang}
          translations={translations}
        />
      </CardContent>
    </Card>
  );
}
