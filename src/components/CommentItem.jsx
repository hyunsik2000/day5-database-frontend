export default function CommentItem({ comment, onEdit, onDelete }) {
  return (
    <li className="px-6 py-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm text-slate-900">
            <span className="font-semibold">
              {comment.customer?.first_name ?? "user_first"}{" "}
              {comment.customer?.last_name ?? "user_last"}
            </span>
          </div>
          <div className="mt-2 text-sm text-slate-700 leading-relaxed">
            {comment.content ?? ""}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(comment.comment_id)}
            className="rounded-2xl bg-slate-100 text-slate-700 text-sm px-4 py-2 shadow-sm cursor-pointer"
          >
            수정
          </button>
          <button
            onClick={() => onDelete(comment.comment_id)}
            className="rounded-2xl bg-slate-100 text-slate-700 text-sm px-4 py-2 shadow-sm cursor-pointer"
          >
            삭제
          </button>
        </div>
      </div>
    </li>
  );
}
