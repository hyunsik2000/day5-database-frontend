import { useEffect, useState } from "react";
import {
  createComment,
  deleteComment,
  getComments,
  updateComment,
} from "../api/endpoints";

export default function CommentsModal({ postId, onClose }) {
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await getComments(postId, { page: 1, limit: 10 });
      setComments(res.data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [postId]);

  const onCreate = async () => {
    if (!content.trim()) return;
    console.log(postId);
    try {
      setError("");
      await createComment(postId, {
        postId: Number(postId),
        customerId: 1,
        content: content.trim(),
      });
      setContent("");
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const onEdit = async (commentId) => {
    const newContent = prompt("수정할 내용:", "");
    if (!newContent?.trim()) return;

    try {
      setError("");
      await updateComment(commentId, {
        customerId: 1,
        content: newContent.trim(),
      });
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const onDelete = async (commentId) => {
    const ok = confirm("댓글 삭제할까요?");
    if (!ok) return;

    try {
      setError("");
      await deleteComment(commentId);
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  // ESC로 닫기
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50">
      {/* overlay */}
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />

      {/* modal */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-190">
        <div className="rounded-3xl bg-white shadow-lg px-10 py-8">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xl font-semibold text-slate-900">
                Comments
              </div>
              <div className="text-sm text-slate-500 mt-1">
                postId: <span className="font-mono">{postId}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="rounded-2xl bg-slate-100 text-slate-700 text-sm px-4 py-2 shadow-sm"
            >
              닫기
            </button>
          </div>

          {error && (
            <div className="mt-6 rounded-2xl bg-slate-50 border border-slate-200 px-5 py-4 text-slate-700">
              에러: {error}
            </div>
          )}

          {/* create */}
          <div className="mt-7 rounded-3xl bg-white shadow-sm border border-slate-100 p-6">
            <div className="text-sm text-slate-600 mb-3">댓글 작성</div>
            <div className="flex gap-3">
              <input
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="댓글 내용"
                className="flex-1 rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none"
              />
              <button
                onClick={onCreate}
                className="rounded-2xl bg-slate-900 text-white text-sm px-5 py-3 shadow-sm"
              >
                등록
              </button>
            </div>
            <div className="text-xs text-slate-400 mt-3">
              ※ 닉네임은 항상 Mary SMITH
            </div>
          </div>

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

            <div className="max-h-85 overflow-y-auto">
              {comments.length === 0 && !loading ? (
                <div className="px-6 py-10 text-sm text-slate-500">
                  현재 댓글이 없습니다.
                </div>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {comments.map((c) => (
                    <li key={c.comment_id} className="px-6 py-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-sm text-slate-900">
                            <span className="font-semibold">
                              {c.customer?.first_name ?? "user_first"}{" "}
                              {c.customer?.last_name ?? "user_last"}
                            </span>
                          </div>
                          <div className="mt-2 text-sm text-slate-700 leading-relaxed">
                            {c.content ?? ""}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => onEdit(c.comment_id)}
                            className="rounded-2xl bg-slate-100 text-slate-700 text-sm px-4 py-2 shadow-sm"
                          >
                            수정
                          </button>
                          <button
                            onClick={() => onDelete(c.comment_id)}
                            className="rounded-2xl bg-slate-100 text-slate-700 text-sm px-4 py-2 shadow-sm"
                          >
                            삭제
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={load}
              className="rounded-2xl bg-slate-100 text-slate-700 text-sm px-4 py-2 shadow-sm"
            >
              새로고침
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
