import { useQuery } from "@tanstack/react-query";
import { getCategory } from "../../services/admin";
import styles from "./Sidebar.module.css";

function Sidebar() {
  const { data } = useQuery(["get-categorys"], getCategory);

  return (
    <div className={styles.sidebar}>
      <h4>دسته ها</h4>
      <ul>
        {data?.data.map((cat) => (
          <li key={cat._id}>
            <img src={`${cat.icon}.svg`} />
            <p>{cat.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
