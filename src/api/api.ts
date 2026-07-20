import {
  COMMENTS_ENDPOINT,
  POSTS_ENDPOINT,
  USERS_ENDPOINT,
} from "../consts/endpoints";
import {
  Comments,
  CommentsResponse,
  Post,
  PostsResponse,
  User,
  UserResponse,
} from "../types/type";

export const getComments = async (): Promise<Comments[]> => {
  const address = `${process.env.REACT_APP_API}${COMMENTS_ENDPOINT}`;

  const response = await fetch(address);
  console.log(response);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const json: CommentsResponse = await response.json();

  if (!json.comments || !Array.isArray(json.comments)) {
    throw new Error("Invalid response format: comments array not found");
  }

  return json.comments;
};

export const getPosts = async (): Promise<Post[]> => {
  const address = `${process.env.REACT_APP_API}${POSTS_ENDPOINT}`;

  const response = await fetch(address);
  console.log(response);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const json: PostsResponse = await response.json();

  if (!json.posts || !Array.isArray(json.posts)) {
    throw new Error("Invalid response format: posts array not found");
  }

  return json.posts;
};

export const getUsers = async (): Promise<User[]> => {
  const address = `${process.env.REACT_APP_API}${USERS_ENDPOINT}`;

  const response = await fetch(address);
  console.log(response);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const json: UserResponse = await response.json();

  return json.users;
};
