import { useQuery } from "@tanstack/react-query";
import { getComments, getPosts, getUsers } from "../api/api";

export const queryKeys = {
  comments: ["comments"] as const,
  posts: ["posts"] as const,
  users: ["users"] as const,
};

export const usePosts = () => {
  return useQuery({
    queryKey: queryKeys.posts,
    queryFn: getPosts,
  });
};

export const useUsers = () => {
  return useQuery({
    queryKey: queryKeys.users,
    queryFn: getUsers,
  });
};

export const useComments = () => {
  return useQuery({
    queryKey: queryKeys.comments,
    queryFn: getComments,
  });
};

export const usePostComments = (postId: number) => {
  return useQuery({
    queryKey: [...queryKeys.comments, postId],
    queryFn: getComments,
    select: (data) => data.filter((comment) => comment.postId === postId),
  });
};

export const useUser = (userId: number) => {
  return useQuery({
    queryKey: [...queryKeys.users, userId],
    queryFn: getUsers,
    select: (data) => data.find((user) => user.id === userId),
  });
};
