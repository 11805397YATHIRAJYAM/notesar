import { useEffect, useState } from "react";
import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";
import SearchBar from "../components/SearchBar";
import { getNotes, saveNotes } from "../utils/localStorage";

function Home() {
  const [notes, setNotes] = useState(getNotes());
  const [search, setSearch] = useState("");

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const addNote = (note) => {
    setNotes([note, ...notes]);
  };

  const deleteNote = (id) => {
    setNotes(notes.map((note) =>
      note.id === id ? { ...note, trashed: true } : note
    ));
  };

  const pinNote = (id) => {
    setNotes(notes.map((note) =>
      note.id === id ? { ...note, pinned: !note.pinned } : note
    ));
  };

  const archiveNote = (id) => {
    setNotes(notes.map((note) =>
      note.id === id ? { ...note, archived: !note.archived } : note
    ));
  };

  const filteredNotes = notes
    .filter((note) => !note.archived && !note.trashed)
    .filter(
      (note) =>
        note.title.toLowerCase().includes(search.toLowerCase()) ||
        note.description.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => b.pinned - a.pinned);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <NoteForm addNote={addNote} />
      <SearchBar search={search} setSearch={setSearch} />

      <div className="grid md:grid-cols-3 gap-4">
        {filteredNotes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            deleteNote={deleteNote}
            pinNote={pinNote}
            archiveNote={archiveNote}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
