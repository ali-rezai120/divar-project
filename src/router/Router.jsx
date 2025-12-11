import { Navigate, Route, Routes } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import HomePage from "../pages/HomePage";
import AuthPage from "../pages/AuthPage";
import DashbordPage from "../pages/DashbordPage";
import AdminPage from "../pages/AdminPage";
import PageNotFound from "../pages/404";
import { getProfile } from "../services/user";
import Loader from "../components/module/Loader";

function Router() {
  const { data, isLoading, error } = useQuery(["profile"], getProfile);

  if (isLoading) return <Loader />;

  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route
        path="/dashbord"
        element={data ? <DashbordPage /> : <Navigate to="/auth" />}
      />
      <Route
        path="/auth"
        element={!data ? <AuthPage /> : <Navigate to="/dashbord" />}
      />
      <Route
        path="/admin"
        element={
          data && data.data.role === "ADMIN" ? (
            <AdminPage />
          ) : (
            <Navigate to="/" />
          )
        }
      />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default Router;
