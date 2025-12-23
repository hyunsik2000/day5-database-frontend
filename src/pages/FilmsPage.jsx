import { useEffect, useState } from "react";
import { getFilms } from "../api/endpoints";
import CommentsModal from "./CommentsModal";

export default function FilmsPage() {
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

  return (
    <div className="w-[960px] mx-auto">
      <div className="rounded-3xl bg-white shadow-sm px-10 py-8">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-2xl font-semibold text-slate-900">Films</div>
          </div>
          <div className="text-sm text-slate-500">총 {films.length}개</div>
        </div>

        {error && (
          <div className="mt-6 rounded-2xl bg-slate-50 border border-slate-200 px-5 py-4 text-slate-700">
            에러: {error}
          </div>
        )}

        <div className="mt-8 grid grid-cols-2 gap-6">
          {films.map((f) => (
            <div
              key={f.film_id}
              onClick={() => openComments(f.film_id)}
              className="rounded-3xl bg-white shadow-sm border border-slate-100 px-6 py-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-base font-semibold text-slate-900">
                    {f.title}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    film_id: <span className="font-mono">{f.film_id}</span>
                  </div>
                </div>
              </div>

              {f.description && (
                <div className="mt-4 text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {f.description}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {open && (
        <CommentsModal
          // 요청사항: film id에 맞춰 보여주기 → 여기서는 film_id를 postId로 그대로 사용
          postId={selectedFilmId}
          onClose={closeComments}
        />
      )}
    </div>
  );
}
