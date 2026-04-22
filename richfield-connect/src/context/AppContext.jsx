import { useEffect, useReducer } from "react";
import {
  loadPostsFromStorage,
  loadUserFromStorage,
  savePostsToStorage,
  saveUserToStorage,
} from "../utils/localStorage";
import { AppContext } from "./AppContextObject";

const initialState = {
  user: null,
  posts: [],
};

function appReducer(state, action) {
  switch (action.type) {
    case "LOAD_INITIAL_DATA":
      return {
        ...state,
        user: action.payload.user,
        posts: action.payload.posts,
      };
    case "REGISTER_USER":
      return {
        ...state,
        user: action.payload,
      };
    case "UPDATE_BIO":
      return {
        ...state,
        user: state.user ? { ...state.user, bio: action.payload } : state.user,
      };
    case "ADD_POST":
      return {
        ...state,
        posts: [action.payload, ...state.posts],
      };
    case "TOGGLE_LIKE":
      return {
        ...state,
        posts: state.posts.map((post) => {
          if (post.id !== action.payload) {
            return post;
          }

          const nextLiked = !post.liked;
          const nextLikes = nextLiked ? post.likes + 1 : Math.max(post.likes - 1, 0);

          return { ...post, liked: nextLiked, likes: nextLikes };
        }),
      };
    case "DELETE_POST":
      return {
        ...state,
        posts: state.posts.filter((post) => post.id !== action.payload),
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(
    appReducer,
    initialState,
    () => ({
      user: loadUserFromStorage(),
      posts: loadPostsFromStorage(),
    })
  );

  useEffect(() => {
    saveUserToStorage(state.user);
  }, [state.user]);

  useEffect(() => {
    savePostsToStorage(state.posts);
  }, [state.posts]);

  const value = {
    user: state.user,
    posts: state.posts,
    registerUser: (user) => dispatch({ type: "REGISTER_USER", payload: user }),
    updateBio: (bioText) => dispatch({ type: "UPDATE_BIO", payload: bioText }),
    addPost: (post) => dispatch({ type: "ADD_POST", payload: post }),
    toggleLike: (postId) => dispatch({ type: "TOGGLE_LIKE", payload: postId }),
    deletePost: (postId) => dispatch({ type: "DELETE_POST", payload: postId }),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
