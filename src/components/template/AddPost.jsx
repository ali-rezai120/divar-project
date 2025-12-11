import { useQuery } from "@tanstack/react-query";
import { getCategory } from "../../services/admin";

import styles from "./AddPost.module.css";
import { useState } from "react";
import { getCookie } from "../../utils/cookie";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

function AddPost() {
  const [form, setForm] = useState({
    title: "",
    content: "",
    city: "",
    category: "",
    amount: null,
    images: null,
  });

  const { data } = useQuery(["get-categorys"], getCategory);

  const changeHandler = (e) => {
    const { name } = e.target;
    const { value } = e.target;
    if (name !== "images") {
      setForm({ ...form, [name]: value });
    } else {
      setForm({ ...form, [name]: e.target.files[0] });
    }
  };

  const addHandler = (e) => {
    e.preventDefault();

    const formDate = new FormData();
    for (let i in form) {
      formDate.append(i, form[i]);
    }
    const token = getCookie("accessToken");

    axios
      .post(`${import.meta.env.VITE_BASE_URL}post/create`, formDate, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `bearer ${token}`,
        },
      })
      .then((res) => toast.success(res.data.message))
      .catch(() => toast.error("مشکلی پیش امده است"));

    console.log(formDate);
  };

  return (
    <form onChange={changeHandler} className={styles.form}>
      <h3>افزودن اگهی</h3>
      <label htmlFor="title">عنوان</label>
      <input type="text" name="title" id="title" />
      <label htmlFor="content">توضیحات</label>
      <textarea name="content" id="content" />
      <label htmlFor="amount">قیمت</label>
      <input type="number" name="amount" id="amount" />
      <label htmlFor="city">شهر</label>
      <input type="text" name="city" id="city" />
      <label htmlFor="category">دسته بندی</label>
      <select name="category" id="category">
        {data?.data.map((i) => (
          <option key={i._id} value={i._id}>
            {i.name}
          </option>
        ))}
      </select>
      <label htmlFor="images">عکس</label>
      <input type="file" name="images" id="images" />
      <button onClick={addHandler}>ایجاد</button>
      <Toaster />
    </form>
  );
}

export default AddPost;
