// import { useQuery } from "@tanstack/react-query";
import { getNotesApiBaseUrl } from "../config/api";
import { ApiNote, Note } from "../types/notes";

const NOTES_API_BASE_URL = getNotesApiBaseUrl();
// const NOTES_QUERY_KEY = ["notes"];

const mapNoteFromApi = (apiNote: ApiNote): Note => ({
  id: apiNote.id,
  content: apiNote.content,
  createdAt: apiNote.created_at,
});

export const fetchNotes = async (page: number): Promise<Note[]> => {
  const res = await fetch(`${NOTES_API_BASE_URL}?page=${page}&page_size=10`);
  if (!res.ok) {
    // TODO: log error
    throw new Error(`Failed to fetch notes: ${res.status} ${res.statusText}`);
  }

  const data: ApiNote[] = await res.json();
  return data.map(mapNoteFromApi);
};

// export const useFetchNotes = () => {
//   return useQuery({
//     queryKey: NOTES_QUERY_KEY,
//     queryFn: fetchNotes,
//     refetchOnMount: true,
//     refetchOnWindowFocus: true,
//     staleTime: 1000 * 60 * 5, // cache for 5 minutes
//   });
// };
