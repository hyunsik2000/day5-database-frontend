import { fetchApi } from "./client";

// film 부분
export const getFilms = () => fetchApi("/film");

// post 부분
export const getPosts = () => fetchApi("/film/post");
export const getPost = (postId) => fetchApi(`/film/post/${postId}`);

// comment 부분
export const getComments = (postId, { page = 1, limit = 10 } = {}) =>
  fetchApi(`/film/post/${postId}/comment?page=${page}&limit=${limit}`);

export const createComment = (postId, body) =>
  fetchApi(`/film/post/${postId}/comment`, {
    method: "POST",
    body: JSON.stringify(body),
  });

export const updateComment = (commentId, body) =>
  fetchApi(`/film/post/comment/${commentId}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });

export const deleteComment = (commentId) =>
  fetchApi(`/film/post/comment/${commentId}`, {
    method: "DELETE",
  });

// like 부분
export const toggleLike = (body) =>
  fetchApi(`/film/post/like`, { method: "POST", body: JSON.stringify(body) });
