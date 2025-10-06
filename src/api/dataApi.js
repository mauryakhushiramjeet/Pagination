import axios from "axios";

export const getUserData = async () => {
  try {
    const res = await axios.get("http://localhost:3001/getData");
    return res.data;
  } catch (error) {
    throw error;
  }
};
export const postUserData = async (data) => {
  try {
    const res = await axios.post("http://localhost:3001/getData", { data });
    return res.data;
  } catch (error) {
    throw error;
  }
};

// user data get
export const fetchUseData = () => {
  return axios
    .get("http://localhost:3001/userData")
    .then((res) => res.data)
    .catch((error) => error.message);
};

export const postData = (name, email) => {
  axios
    .post("http://localhost:3001/userData", name, email)
    .then((res) => res.data)
    .catch((error) => error.message);
};
export const delteData = (id) => {
  axios
    .delete(`http://localhost:3001/userData/${id}`)
    .then((res) => `User data is delted successfully ${res.data}`)
    .catch((error) => error.message);
};
export const updateUserData = ({ id, name, email }) => {
  console.log(id, name, email);
  axios
    .patch(`http://localhost:3001/userData/${id}`, { name, email })
    .then((res) => `User data is updated successfully ${res.data}`)
    .catch((error) => error.message);
};
