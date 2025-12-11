import { useState } from "react";
import styles from "./CategoryFrom.module.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCategory } from "../../services/admin";
import toast, { Toaster } from "react-hot-toast";

function CategoryFrom() {
  const queryCilent = useQueryClient();
  const [form, setForm] = useState({ name: "", slug: "", icon: "" });

  const { mutate, isLoading, error, data } = useMutation(addCategory, {
    onSuccess: () => queryCilent.invalidateQueries("get-categorys"),
  });
  console.log({ isLoading, error, data });

  const changeHandler = (e) => {
    const { name } = e.target;
    const { value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const submitHandler = (e) => {
    e.preventDefault();

    if (!form.name || !form.slug || !form.slug)
      toast.error("لطفامشخصات دسته بندی را کامل کنید");

    if (data?.status === 201) {
      return toast.success("دسته بندی باموفقیت اضافه شد");
    }

    if (!!error) toast.error("مشکلی پیش امده است");

    mutate(form);
    console.log(form);
  };

  return (
    <form
      onSubmit={submitHandler}
      onChange={changeHandler}
      className={styles.form}
    >
      <h3>دسته بندی جدید</h3>
      <label htmlFor="name">اسم دسته بندی</label>
      <input type="text" name="name" id="name" />
      <label htmlFor="slug">اسلاگ</label>
      <input type="text" name="slug" id="slug" />
      <label htmlFor="icon">ایکون</label>
      <input type="text" name="icon" id="icon" />
      <button disabled={isLoading} type="submit">
        ایجاد
      </button>
      <Toaster />
    </form>
  );
}

export default CategoryFrom;
