import React, { useState, useEffect, useRef } from "react";
import { fetchNotes } from "~/src/api/notesApi";
import Note from "~/src/components/Note/Note";
import SectionHeading from "~/src/components/ui/SectionHeading/SectionHeading";
import ResponsiveList from "~/src/components/ui/ResponsiveList/ResponsiveList";
import { useQuery } from "@tanstack/react-query";
import { Note as NoteT } from "~/src/types/notes";

const PAGE_SIZE = 10;

const Notes: React.FC = () => {
  const [page, setPage] = useState(1);
  const [notes, setNotes] = useState<NoteT[]>([]);
  const bottomTriggerRef = useRef(null);

  const { data, isFetching } = useQuery({
    queryKey: ["notes", page],
    queryFn: () => fetchNotes(page),
  });

  useEffect(() => {
    if (data) {
      setNotes((prev) => {
        const existingIds = new Set(prev.map((item) => item.id));
        const newItems = data.filter((item) => !existingIds.has(item.id));
        return [...prev, ...newItems];
      });
    }
  }, [data]);

  const hasMore = data ? data.length === PAGE_SIZE : true;

  useEffect(() => {
    const target = bottomTriggerRef.current;
    if (!target || !hasMore) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !isFetching) {
        setPage((prevPage) => prevPage + 1);
      }
    });

    observer.observe(target);

    return () => observer.disconnect();
  }, [hasMore, isFetching]);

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
