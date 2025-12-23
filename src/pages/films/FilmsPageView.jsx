import CommentsModal from "@pages/comments/CommentsModal";
import { FilmCard } from "./FilmCard";

export default function FilmsPageView({
  films,
  error,
  open,
  selectedFilmId,
  onOpenComments,
  onCloseComments,
}) {
  return (
    <main className="w-[960px] mx-auto">
      <section className="rounded-3xl bg-white shadow-sm px-10 py-8">
        <header className="flex items-end justify-between">
          <h1 className="text-2xl font-semibold text-slate-900">Films</h1>
        </header>
        {error && (
          <div className="mt-6 rounded-2xl bg-slate-50 border border-slate-200 px-5 py-4 text-slate-700">
            에러: {error}
          </div>
        )}
        <div className="mt-8 grid grid-cols-2 gap-6">
          {films.map((film) => (
            <FilmCard
              key={film.film_id}
              film={film}
              onOpenComments={onOpenComments}
            />
          ))}
        </div>
      </section>
      {open && (
        <CommentsModal postId={selectedFilmId} onClose={onCloseComments} />
      )}
    </main>
  );
}
