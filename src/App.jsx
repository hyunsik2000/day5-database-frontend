import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import FilmsPage from "./pages/FilmsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<FilmsPage />} />
      </Route>
    </Routes>
  );
}
