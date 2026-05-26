import { useState } from "react";
import { getNotes, saveNotes } from "../utils/localStorage";
import NoteCard from "../components/NoteCard";

function Trash() {
  const [notes, setNotes] = useState(getNotes());

  const restoreNote = (id) => {
    const updated = notes.map((note) =>
      note.id === id ? { ...note, trashed: false } : note
    );

    setNotes(updated);
    saveNotes(updated);
  };

  const permanentDelete = (id) => {
    const updated = notes.filter((note) => note.id !== id);

    setNotes(updated);
    saveNotes(updated);
  };

  return (
    <div className="p-6 grid md:grid-cols-3 gap-4">
      {notes.filter((n) => n.trashed).map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          restoreNote={restoreNote}
          permanentDelete={permanentDelete}
        />
      ))}
    </div>
  );
}

export default Trash;
