import { useQuery } from "@tanstack/react-query";
import Main from "../components/template/Main";
import Sidebar from "../components/template/Sidebar";
import { getAllPost } from "../services/user";
import Loader from "../components/module/Loader";

const style = { display: "flex" };

function HomePage() {
  const { data, isLoading } = useQuery(["post-list"], getAllPost);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div style={style}>
          <Sidebar />
          <Main data={data} />
        </div>
      )}
    </>
  );
}

export default HomePage;
