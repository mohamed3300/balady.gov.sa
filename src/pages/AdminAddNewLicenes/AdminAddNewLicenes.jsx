import { useContext, useEffect, useState } from "react";
import { backEndBaseUrl, GlobalContext } from "../../Context/GlobalContext";
import { useNavigate } from "react-router-dom";
import LicenesDataPage from "../LicenesDataPage/LicenesDataPage";
import LoaderComponent from "../../Component/LoaderComponent/LoaderComponent";

const AdminAddNewLicenes = () => {
  const { isAdminUser } = useContext(GlobalContext);
  const navigation = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [userQrCodeID, setUserQrCodeID] = useState(null);
  const [formData, setFormData] = useState({
    is_allowed_user: true,
    coordinates_data: {},
    dimensions_boundaries: {},
    construction_components: {},
  });

  const [snackBarConfig, setSnackBarConfig] = useState({
    open: false,
    message: "",
  });

  useEffect(() => {
    if (!isAdminUser) {
      navigation("/login");
    } else {
      setTimeout(() => {
        setIsLoading(false);
      }, 2000);
    }
  }, [isAdminUser]);

  function createNewLicenes() {
    fetch(`${backEndBaseUrl}/create-new-user`, {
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
            message: "حدث خطأ اثناء حفظ البيانات الرجاء المحاولة مرة اخرى",
          });
        } else {
          setUserQrCodeID(result.data._id);
          setIsLoading(false);
          setSnackBarConfig({
            open: true,
            message: "تم حفظ البيانات بنجاح",
          });
        }
      })
      .catch((error) => {
        setIsLoading(false);
        setSnackBarConfig({
          open: true,
          message: "حدث خطأ اثناء حفظ البيانات الرجاء المحاولة مرة اخرى",
        });
        console.log(error, "error post data");
      });
  }
  return isLoading ? (
    <LoaderComponent />
  ) : (
    <>
      <LicenesDataPage
        formData={formData}
        setFormData={setFormData}
        userQrCodeID={userQrCodeID}
        setIsLoading={setIsLoading}
        handleSendDataToAPI={createNewLicenes}
        snackBarConfig={snackBarConfig}
        setSnackBarConfig={setSnackBarConfig}
      />
    </>
  );
};

export default AdminAddNewLicenes;
