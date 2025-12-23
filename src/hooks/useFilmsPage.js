import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getFilms } from "@api/endpoints";

export default function useFilmsPage() {
  const [open, setOpen] = useState(false);
  const [selectedFilmId, setSelectedFilmId] = useState(null);

  const {
    // data, error, isLoading 받아오기
    data: films = [],
    error,
    isLoading,
  } = useQuery({
    queryKey: ["films"],
    queryFn: async () => {
      const res = await getFilms();
      return res.data ?? res;
    },
  });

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
    isLoading,
    open,
    selectedFilmId,
    openComments,
    closeComments,
  };
}
