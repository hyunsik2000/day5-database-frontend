import useFilmsPage from "../../hooks/useFilmsPage";
import FilmsPageView from "./FilmsPageView";

export default function FilmsPage() {
  const { films, error, open, selectedFilmId, openComments, closeComments } =
    useFilmsPage();

  return (
    <FilmsPageView
      films={films}
      error={error}
      open={open}
      selectedFilmId={selectedFilmId}
      onOpenComments={openComments}
      onCloseComments={closeComments}
    />
  );
}
