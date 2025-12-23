import { useEffect, useState } from "react";
import { getFilms } from "../api/endpoints";

export default function useFilmsPage() {
  const [films, setFilms] = useState([]);
  const [error, setError] = useState("");

  const [open, setOpen] = useState(false);
  const [selectedFilmId, setSelectedFilmId] = useState(null);

  useEffect(() => {
    getFilms()
      .then((res) => setFilms(res.data ?? res))
      .catch((e) => setError(e.message));
  }, []);

  const openComments = (filmId) => {
    setSelectedFilmId(filmId);
    setOpen(true);
  };

  const closeComments = () => {
    setOpen(false);
    setSelectedFilmId(null);
  };

  return {
    films,
    error,
    open,
    selectedFilmId,
    openComments,
    closeComments,
  };
}
