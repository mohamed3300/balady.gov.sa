import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GlobalContext } from "../../Context/GlobalContext";

const Main = () => {
  const { isAdminUser } = useContext(GlobalContext);
  const navigation = useNavigate();

  useEffect(() => {
    if (isAdminUser) {
      navigation("/admin/new-license");
    }
  }, []);

  return <div></div>;
};

export default Main;
