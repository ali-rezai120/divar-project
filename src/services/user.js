import api from "../configs/api";

const getProfile = () => api.get("user/whoami").then((res) => res || false);

const getMyPost = () => api.get("post/my");

const getAllPost = () => api.get("");

export { getProfile, getMyPost, getAllPost };
