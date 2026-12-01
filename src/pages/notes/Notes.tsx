import React from "react";
import { useFetchNotes } from "~/src/api/notesApi";
import Note from "~/src/components/Note/Note";
import SectionHeading from "~/src/components/ui/SectionHeading/SectionHeading";
import ResponsiveList from "~/src/components/ui/ResponsiveList/ResponsiveList";

const Notes: React.FC = () => {
  const { data: notes = [] } = useFetchNotes();

  return (
    <div>
      <SectionHeading>Notes</SectionHeading>
      <ResponsiveList>
        {notes.map((note) => (
          <Note key={note.id} note={note} />
        ))}
      </ResponsiveList>
    </div>
  );
};

export default Notes;
