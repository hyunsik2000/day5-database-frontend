import useComments from "../../hooks/useComments";
import CommentItem from "../../components/CommentItem";

export default function CommentsModal({ postId, onClose }) {
  const {
    comments,
    content,
    setContent,
    error,
    loading,
    load,
    onCreate,
    onEdit,
    onDelete,
    onEnterKeyDown,
  } = useComments({ postId, onClose });

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px]">
        <div className="rounded-3xl bg-white px-10 py-8">
          <div className="flex items-start justify-between">
            <div className="text-xl font-semibold text-slate-900">댓글</div>

            <button
              onClick={onClose}
              className="rounded-2xl bg-slate-100 text-slate-700 text-sm px-4 py-2 shadow-sm cursor-pointer"
            >
              닫기
            </button>
          </div>

          {error && (
            <div className="mt-6 rounded-2xl bg-slate-50 border border-slate-200 px-5 py-4 text-slate-700">
              에러: {error}
            </div>
          )}

          {/* list */}
          <div className="mt-7 rounded-3xl bg-white shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between">
              <div className="text-sm font-semibold text-slate-900">
                댓글 목록
              </div>
              <div className="text-sm text-slate-500">
                {loading ? "로딩중..." : `${comments.length}`}
              </div>
            </div>

            <div className="max-h-[340px] overflow-y-auto">
              {comments.length === 0 && !loading ? (
                <div className="px-6 py-10 text-sm text-slate-500">
                  현재 댓글이 없습니다.
                </div>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {comments.map((comment) => (
                    <CommentItem
                      key={comment.comment_id}
                      comment={comment}
                      onEdit={onEdit}
                      onDelete={onDelete}
                    />
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* create */}
          <div className="mt-7 rounded-3xl bg-white shadow-sm border border-slate-100 p-6">
            <div className="text-xs text-slate-400 mb-3">
              ※ 닉네임은 항상 Mary SMITH
            </div>
            <div className="flex gap-3">
              <input
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="댓글 내용"
                className="flex-1 rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none"
                onKeyDown={onEnterKeyDown}
              />
              <button
                onClick={onCreate}
                className="rounded-2xl bg-slate-900 text-white text-sm px-5 py-3 shadow-sm cursor-pointer"
              >
                등록
              </button>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={load}
              className="rounded-2xl bg-slate-100 text-slate-700 text-sm px-4 py-2 shadow-sm cursor-pointer"
            >
              새로고침
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
