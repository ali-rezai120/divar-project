import { sp } from "../../utils/numbers";
import styles from "./Main.module.css";

function Main({ data }) {
  return (
    <div className={styles.container}>
      {data.data.posts.map((i) => (
        <div key={i._id} className={styles.card}>
          <div className={styles.info}>
            <p>{i.options.title}</p>
            <div>
              <p>{sp(i.amount)} تومان</p>
              <span>{i.options.city}</span>
            </div>
          </div>
          <img src={`${import.meta.env.VITE_BASE_URL}${i.images[0]}`} />
        </div>
      ))}
    </div>
  );
}

export default Main;
