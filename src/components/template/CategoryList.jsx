import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteCategory, getCategory } from "../../services/admin";
import Loader from "../module/Loader";
import styles from "./CategoryList.module.css";
import toast, { Toaster } from "react-hot-toast";

function CategoryList() {
  const queryCilent = useQueryClient();
  const { data, isLoading } = useQuery(["get-categorys"], getCategory);
  console.log({ data, isLoading });

  const { mutate, error } = useMutation(deleteCategory, {
    onSuccess: () => queryCilent.invalidateQueries("get-categorys"),
  });

  const deleteHandler = (id) => {
    mutate(id);

    if (!error) toast.success("دسته بندی باموفقیت حذف شد");
  };

  return (
    <div className={styles.list}>
      {isLoading ? (
        <Loader />
      ) : (
        data.data.map((i) => (
          <div className={styles.category} key={i._id}>
            <img src={`${i.icon}.svg`} />
            <h5>{i.name}</h5>
            <p>slug: {i.slug}</p>
            <button onClick={() => deleteHandler(i._id)}>
              حذف دسته بندی
            </button>
          </div>
        ))
      )}
      <Toaster />
    </div>
  );
}

export default CategoryList;
