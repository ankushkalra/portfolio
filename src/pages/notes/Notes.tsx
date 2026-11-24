import React from "react";
import { useFetchNotes } from "~/src/api/notesApi";
import Note from "~/src/components/Note/Note";

const Notes: React.FC = () => {
  const { data: notes = [] } = useFetchNotes();

  return (
    <div>
      <p>Notes</p>
      {notes.map((note) => (
        <Note key={note.id} note={note} />
      ))}
    </div>
  );
};

export default Notes;
