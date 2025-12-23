import { Routes, Route } from "react-router-dom";
import Layout from "@layouts/Layout";
import FilmsPage from "@pages/films/FilmsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<FilmsPage />} />
      </Route>
    </Routes>
  );
}
