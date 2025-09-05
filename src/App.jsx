import React from "react";
import { Routes, Route } from "react-router-dom";
import { Footer, NavBar } from "./Component";
import { Main } from "./pages";
import Login from "./pages/Login/Login";
import ChangePasswordForm from "./pages/ChangePassword/ChangePassword";
import GlobalContextProvider from "./Context/GlobalContext";
import AdminAddNewLicenes from "./pages/AdminAddNewLicenes/AdminAddNewLicenes";
import UserLicenesData from "./pages/UserLicenesData/UserLicenesData";
const App = () => {
  return (
    <GlobalContextProvider>
      <div>
        <NavBar />
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/user/:user_id" element={<UserLicenesData />} />
          <Route path="/admin/new-license" element={<AdminAddNewLicenes />} />
          <Route path="/login" element={<Login />} />
          <Route path="/change-password" element={<ChangePasswordForm />} />
        </Routes>
        <Footer />
      </div>
    </GlobalContextProvider>
  );
};

export default App;
