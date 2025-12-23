import { apiFetch } from "./client";

// film 부분
export const getFilms = () => apiFetch("/film");

// post 부분
export const getPosts = () => apiFetch("/film/post");
export const getPost = (postId) => apiFetch(`/film/post/${postId}`);

// comment 부분
export const getComments = (postId, { page = 1, limit = 10 } = {}) =>
  apiFetch(`/film/post/${postId}/comment?page=${page}&limit=${limit}`);

export const createComment = (postId, body) =>
  apiFetch(`/film/post/${postId}/comment`, {
    method: "POST",
    body: JSON.stringify(body),
  });

export const updateComment = (commentId, body) =>
  apiFetch(`/film/post/comment/${commentId}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });

export const deleteComment = (commentId) =>
  apiFetch(`/film/post/comment/${commentId}`, {
    method: "DELETE",
  });

// like 부분
export const toggleLike = (body) =>
  apiFetch(`/film/post/like`, { method: "POST", body: JSON.stringify(body) });
