import React from "react";
import { Note } from "~/src/types/notes";
import Card from "../ui/Card/Card";

const Note: React.FC<{ note: Note }> = ({ note }) => {
  return (
    <Card>
      <p>{note.id}</p>
      <p>{note.content}</p>
    </Card>
  );
};

export default Note;
