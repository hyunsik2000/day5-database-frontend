export function FilmCard({ film, onOpenComments }) {
  const {
    film_id,
    title,
    description,
    release_year,
    length,
    rental_duration,
    rating,
    special_features,
  } = film;

  return (
    <article
      onClick={() => onOpenComments(film_id)}
      className="rounded-3xl bg-white shadow-sm border border-slate-100 px-7 py-6 cursor-pointer"
    >
      {/* 제목 */}
      <div className="flex items-start justify-between gap-4">
        <div className="text-base font-semibold text-slate-900 truncate">
          {title}
        </div>
        <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          {rating ?? "NR"}
        </span>
      </div>
      <div className="mt-4 text-sm text-slate-700 leading-relaxed line-clamp-3">
        {description}
      </div>

      {/* 부가 정보들 */}
      <div className="mt-5 rounded-2xl bg-slate-50 border border-slate-100 px-4 py-4">
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <div className="text-slate-500">
            개봉연도{" "}
            <span className="text-slate-900 font-medium ml-2">
              {release_year ?? "-"}
            </span>
          </div>
          <div className="text-slate-500">
            러닝타임{" "}
            <span className="text-slate-900 font-medium ml-2">
              {length ? `${length} min` : "-"}
            </span>
          </div>

          <div className="text-slate-500">
            대여기간{" "}
            <span className="text-slate-900 font-medium ml-2">
              {rental_duration ? `${rental_duration} days` : "-"}
            </span>
          </div>
        </div>
      </div>

      {/* features */}
      {special_features.length > 0 && ( // 배열로 있고 값이 존재하면
        <div className="mt-5 flex flex-wrap gap-2">
          {special_features.slice(0, 4).map((feat) => (
            <span
              key={feat}
              className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600"
            >
              {feat}
            </span>
          ))}
          {special_features.length > 4 && ( // 더 많으면 보이게
            <Chip>+{special_features.length - 4}</Chip>
          )}
        </div>
      )}
    </article>
  );
}
