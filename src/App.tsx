import { BrowserRouter, Routes, Route } from "react-router";
import Projects from "~/src/pages/projects/Projects";
import Home from "~/src/pages/home/Home";
import ProjectDetailsPage from "~/src/pages/project-details/ProjectDetailsPage";
import Notes from "./pages/notes/Notes";
import {
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      const onError = query.meta?.onError as ((err: Error) => void) | undefined;
      if (onError) {
        onError(error);
      }
    },
  }),
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:projectId" element={<ProjectDetailsPage />} />
          <Route path="/notes" element={<Notes />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
