import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import LicenesDataPage from "../LicenesDataPage/LicenesDataPage";
import NotAllowedUser from "../../Component/NotAllowedUser/NotAllowedUser";
import LoaderComponent from "../../Component/LoaderComponent/LoaderComponent";
import { backEndBaseUrl, GlobalContext } from "../../Context/GlobalContext";

const UserLicenesData = () => {
  const { user_id } = useParams();
  const { isAdminUser } = useContext(GlobalContext);

  const [isLoading, setIsLoading] = useState(true);
  const [userQrCodeID, setUserQrCodeID] = useState(null);
  const [isAllowedUser, setIsAllowedUser] = useState(null);
  const [snackBarConfig, setSnackBarConfig] = useState({
    open: false,
    message: "",
  });
  const [formData, setFormData] = useState({
    coordinates_data: {},
    dimensions_boundaries: {},
    construction_components: {},
  });

  useEffect(() => {
    if (user_id) {
      getCurrentUserData();
    }
  }, []);

  useEffect(() => {
    if (formData._id) {
      setIsLoading(false);
      setIsAllowedUser(formData.is_allowed_user);
    }
  }, [formData._id]);

  function getCurrentUserData() {
    fetch(`${backEndBaseUrl}/get-user-details?id=${user_id}`)
      .then((response) => response.json())
      .then((result) => {
        setFormData({ ...formData, ...result.data });
      })
      .catch((error) => console.log(error, "error get user data"));
  }

  function updateCurrentUserData() {
    fetch(`${backEndBaseUrl}/update-user?id=${user_id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
      }),
    })
      .then((response) => response.json())
      .then((result) => {
        if (result.status == "error") {
          setIsLoading(false);
          setSnackBarConfig({
            open: true,
            message: "حدث خطأ اثناء تعديل البيانات الرجاء المحاولة مرة اخرى",
          });
        } else {
          setIsLoading(false);
          setUserQrCodeID(result.data._id);
          setSnackBarConfig({
            open: true,
            message: "تم تعديل البيانات بنجاح",
          });
        }
      })
      .catch((error) => {
        setIsLoading(false);
        setSnackBarConfig({
          open: true,
          message: "حدث خطأ اثناء تعديل البيانات الرجاء المحاولة مرة اخرى",
        });
        console.log(error, "error post data");
      });
  }

  return isLoading ? (
    <LoaderComponent />
  ) : (
    <>
      {isAllowedUser || isAdminUser ? (
        <LicenesDataPage
          formData={formData}
          setFormData={setFormData}
          userQrCodeID={userQrCodeID}
          setIsLoading={setIsLoading}
          handleSendDataToAPI={updateCurrentUserData}
          snackBarConfig={snackBarConfig}
          setSnackBarConfig={setSnackBarConfig}
        />
      ) : (
        <NotAllowedUser />
      )}
    </>
  );
};

export default UserLicenesData;
