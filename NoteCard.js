function NoteCard({
  note,
  deleteNote,
  pinNote,
  archiveNote,
  restoreNote,
  permanentDelete,
}) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-lg">{note.title}</h2>
        {note.pinned && <span>📌</span>}
      </div>

      <p className="text-gray-600 mt-2">{note.description}</p>

      <div className="flex flex-wrap gap-2 mt-3">
        {note.tags.map((tag, index) => (
          <span
            key={index}
            className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-sm"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex gap-2 mt-4 flex-wrap">
        <button
          onClick={() => pinNote(note.id)}
          className="bg-yellow-400 px-3 py-1 rounded"
        >
          Pin
        </button>

        <button
          onClick={() => archiveNote(note.id)}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          Archive
        </button>

        {restoreNote ? (
          <button
            onClick={() => restoreNote(note.id)}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            Restore
          </button>
        ) : (
          <button
            onClick={() => deleteNote(note.id)}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Delete
          </button>
        )}

        {permanentDelete && (
          <button
            onClick={() => permanentDelete(note.id)}
            className="bg-black text-white px-3 py-1 rounded"
          >
            Delete Forever
          </button>
        )}
      </div>
    </div>
  );
}

export default NoteCard;
