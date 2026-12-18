import React, { useState, useEffect, useCallback } from "react";
import { fetchNotes } from "~/src/api/notesApi";
import Note from "~/src/components/Note/Note";
import SectionHeading from "~/src/components/ui/SectionHeading/SectionHeading";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Note as NoteT } from "~/src/types/notes";
import { useLoadMore } from "./LoadMore";

const PAGE_SIZE = 10;

const Notes: React.FC = () => {
  const [page, setPage] = useState(1);
  const [notes, setNotes] = useState<NoteT[]>([]);

  const { data, isPending, isError, error, isFetching, isPlaceholderData } =
    useQuery({
      queryKey: ["notes", page],
      queryFn: () => fetchNotes(page),
      placeholderData: keepPreviousData,
    });

  useEffect(() => {
    if (!data || isPlaceholderData) return;

    setNotes((prev) => {
      if (page === 1) return data;
      const existingIds = new Set(prev.map((item) => item.id));
      const newItems = data.filter((item) => !existingIds.has(item.id));
      return [...prev, ...newItems];
    });
  }, [data, isPlaceholderData, page]);

  const hasNextPage = Boolean(data && data.length >= PAGE_SIZE);
  const isFetchingNextPage = isFetching && page > 1;

  const fetchNextPage = useCallback(() => {
    if (!isFetching && !isPlaceholderData && hasNextPage) {
      setPage((prev) => prev + 1);
    }
  }, [isFetching, isPlaceholderData, hasNextPage]);

  const sentinelRef = useLoadMore({
    onIntersect: fetchNextPage,
    enabled: hasNextPage && !isFetching && !isPlaceholderData,
    rootMargin: "200px",
  });

  if (isPending) return <p>Loading...</p>;
  if (isError && notes.length === 0) return <p>Error: {error.message}</p>;

  return (
    <div>
      <SectionHeading>Notes</SectionHeading>
      <div style={{ gap: 10 }}>
        {notes.map((note) => (
          <Note key={note.id} note={note} />
        ))}
        {hasNextPage && <div ref={sentinelRef} aria-hidden="true" />}
        {isFetchingNextPage && <p>Loding more...</p>}
      </div>
    </div>
  );
};

export default Notes;
