import { useState } from "react";
import { getNotes, saveNotes } from "../utils/localStorage";
import NoteCard from "../components/NoteCard";

function Archive() {
  const [notes, setNotes] = useState(getNotes());

  const archiveNote = (id) => {
    const updated = notes.map((note) =>
      note.id === id ? { ...note, archived: false } : note
    );

    setNotes(updated);
    saveNotes(updated);
  };

  return (
    <div className="p-6 grid md:grid-cols-3 gap-4">
      {notes.filter((n) => n.archived).map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          archiveNote={archiveNote}
        />
      ))}
    </div>
  );
}

export default Archive;
