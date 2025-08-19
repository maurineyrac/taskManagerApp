import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import List from "@/components/List/List";
import { Plus } from "lucide-react";

export default function Lists({ lang, translations }) {
  const [lists, setLists] = useState(() => {
    const stored = localStorage.getItem("boardLists");
    return stored ? JSON.parse(stored) : [];
  });
  const [listName, setListName] = useState("");
  const translateLang = translations[lang];

  useEffect(() => {
    localStorage.setItem("boardLists", JSON.stringify(lists));
  }, [lists]);

  const addList = () => {
    if (!listName.trim()) return;
    setLists([...lists, { id: Date.now(), name: listName, tasks: [] }]);
    setListName("");
  };

  const updateListTasks = (listId, newTasks) => {
    setLists(
      lists.map((list) =>
        list.id === listId ? { ...list, tasks: newTasks } : list
      )
    );
  };

  const deleteList = (listId) => {
    setLists(lists.filter((list) => list.id !== listId));
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">{translateLang.dashboard}</h1>
      <div className="flex gap-2 mb-4">
        <Input
          name ="listName"
          placeholder={translateLang.placeholderList}
          value={listName}
          onChange={(e) => setListName(e.target.value)}
        />
        <Button onClick={addList}>
          <Plus size={16} className="mr-1" /> {translateLang.addList}
        </Button>
      </div>

      <div className="flex gap-4 flex-col md:flex-row md:flex-wrap md:justify-start items-center">
        {lists.map((list) => (
          <List
            lang={lang}
            translations={translations}
            key={list.id}
            list={list}
            onUpdateTasks={(tasks) => updateListTasks(list.id, tasks)}
            onDeleteList={() => deleteList(list.id)}
          />
        ))}
      </div>
    </div>
  );
}
