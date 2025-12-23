import { useEffect, useState, useCallback } from "react";
import {
  createComment,
  deleteComment,
  getComments,
  updateComment,
} from "../api/endpoints";

export default function useComments({ postId, onClose }) {
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const res = await getComments(postId, { page: 1, limit: 10 });

      setComments(res.data ?? []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    if (postId == null) return;
    load();
  }, [postId, load]);

  const onCreate = async () => {
    if (!content.trim()) return;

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

  const onEnterKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onCreate();
    }
  };

  useEffect(() => {
    if (!onClose) return;
    const handler = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return {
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
  };
}
