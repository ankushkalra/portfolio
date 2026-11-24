import React from "react";
import { Note } from "~/src/types/notes";

const Note: React.FC<{ note: Note }> = ({ note }) => {
  return (
    <div>
      <p>{note.content}</p>
    </div>
  );
};

export default Note;
