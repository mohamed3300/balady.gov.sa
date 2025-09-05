import { useState, useEffect, useContext } from "react";
import { useLocation } from "react-router-dom";
import { GlobalContext } from "../../Context/GlobalContext";
import { Checkbox, FormControlLabel, Button } from "@mui/material";
import CommitmentList from "../../Component/CommitmentList/CommitmentList";
import QrCodeModal from "../../Component/QrCodeModal/QrCodeModal";
import TextFeildComponent from "../../Component/TextFeildComponent/TextFeildComponent";
import SectionDivComponent from "../../Component/SectionDivComponent/SectionDivComponent";
import StaticTableComponent from "../../Component/StaticTableComponent/StaticTableComponent";
import DynamicTableComponent from "../../Component/DynamicTableComponent/DynamicTableComponent";
import {
  mainDataList,
  applicantList,
  ownerList,
  ownershipDocumentData,
  constructionComponentsData,
  cadastralDecisionData,
  dimensionsData,
  directionList,
  landData,
  geographicalSiteData,
  centerPointCoordinate,
  coordinatesData,
  contractData,
  thermalInsulationData,
} from "./ConstantDataLists";
import SnackBarItem from "../../Component/SnackBarItem/SnackBarItem";

const LicenesDataPage = ({
  formData,
  handleSendDataToAPI,
  userQrCodeID,
  setIsLoading,
  snackBarConfig,
  setSnackBarConfig,
}) => {
  const [isQrDialogOpen, setIsQrDialogOpen] = useState(false);
  const { isAdminUser } = useContext(GlobalContext);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (userQrCodeID) {
      handleQrDialogOpen();
    }
  }, [userQrCodeID]);

  const handleQrDialogOpen = () => {
    setIsQrDialogOpen(true);
  };

  const handleQrDialogClose = () => {
    setIsQrDialogOpen(false);
  };

  function handleSubmitData(e) {
    e.preventDefault();
    setIsLoading(true);
    handleSendDataToAPI();
  }

  return (
    <div dir="rtl">
      <h5
        className="p-3 mt-0 shadow-sm"
        style={{
          backgroundColor: "#ffffff",
        }}
      >
        بيانات الرخصة
      </h5>

      <SnackBarItem
        snackBarConfig={snackBarConfig}
        setSnackBarConfig={setSnackBarConfig}
      />

      {/* ----------------------------- qrcode model ----------------------------- */}

      <QrCodeModal
        isQrDialogOpen={isQrDialogOpen}
        handleQrDialogClose={handleQrDialogClose}
        userID={userQrCodeID}
      />

      <div className="p-3 py-4">
        <form
          onSubmit={handleSubmitData}
          className="container py-2 d-flex flex-column shadow rounded-2"
          style={{
            backgroundColor: "#ffffff",
          }}
        >
          {/* ----------------------------- main data ----------------------------- */}

          <SectionDivComponent
            formData={formData}
            dataList={mainDataList}
            title={
              <p style={{ fontFamily: "Changa", fontSize: "" }}>
                البيانات الرئيسية{" "}
              </p>
            }
          />

          {/* ----------------------------- applicant data ----------------------------- */}

          <SectionDivComponent
            formData={formData}
            dataList={applicantList}
            title={"بيانات مقدم الطلب"}
          />

          {/* ----------------------------- owner data ----------------------------- */}

          <StaticTableComponent
            title={"بيانات المالك"}
            formData={formData}
            headersList={ownerList}
            isHiddenFirstCol={true}
            firstColsCells={[{ label: "1" }]}
            minCellWidth={10}
          />

          {/* ----------------------------- ownership document ----------------------------- */}

          <SectionDivComponent
            title={"بيانات وثيقة الملكية "}
            formData={formData}
            dataList={ownershipDocumentData}
          />

          {/* ----------------------------- building components ----------------------------- */}

          {isAdminUser ? (
            <DynamicTableComponent
              title={"مكونات البناء"}
              formData={formData}
              firstHeadCell={"construction_components"}
              headersList={constructionComponentsData}
            />
          ) : (
            <StaticTableComponent
              title={"مكونات البناء"}
              formData={formData}
              firstHeadCell={"construction_components"}
              headersList={constructionComponentsData}
              firstColsCells={Array(
                Math.ceil(
                  Object.entries(formData["construction_components"]).length / 6
                )
              ).fill(0)}
              isNestedName={true}
              isHiddenFirstCol={true}
            />
          )}

          {/* ----------------------------- Dimensions and borders ----------------------------- */}
          <StaticTableComponent
            title={"الأبعاد والحدود"}
            formData={formData}
            firstHeadCell={"dimensions_boundaries"}
            headersList={directionList}
            firstColsCells={dimensionsData}
            isNestedName={true}
          />

          {/* ----------------------------- cadastral decision ----------------------------- */}

          <SectionDivComponent
            title={"بيانات القرار المساحي "}
            dataList={cadastralDecisionData}
            formData={formData}
          />

          {/* ----------------------------- land data ----------------------------- */}

          <StaticTableComponent
            title={"بيانات الاراضي"}
            formData={formData}
            firstCellMinWidth={45}
            firstHeadCell={"#"}
            headersList={landData.slice(0, -1)}
            firstColsCells={[{ label: "1" }]}
            childAfter={
              <div className="py-3">
                <TextFeildComponent
                  input={landData[landData.length - 1]}
                  formData={formData}
                />
              </div>
            }
          />

          {/* ----------------------------- geographical site ----------------------------- */}

          <SectionDivComponent
            title={"بيانات الموقع الجغرافي"}
            formData={formData}
            dataList={geographicalSiteData}
          />

          {/* ----------------------------- center point ----------------------------- */}

          <SectionDivComponent
            title={"إحداثيات نقطة الوسط"}
            formData={formData}
            dataList={centerPointCoordinate}
          />

          {/* ----------------------------- coordinates data ----------------------------- */}

          <StaticTableComponent
            title={"الاحداثيات"}
            formData={formData}
            firstHeadCell={"coordinates_data"}
            headersList={coordinatesData}
            firstColsCells={Array(5).fill(0)}
            isNestedName={true}
            isHiddenFirstCol={true}
          />

          {/* ----------------------------- Contracting data ----------------------------- */}

          <SectionDivComponent
            title={"بيانات التعاقد"}
            formData={formData}
            dataList={contractData}
          />

          {/* ----------------------------- Thermal insulation ----------------------------- */}

          <SectionDivComponent
            title={"بيانات العزل الحراري"}
            formData={formData}
            dataList={thermalInsulationData}
          />

          <CommitmentList />

          {isAdminUser && pathname.includes("user") ? (
            <FormControlLabel
              className="m-0 py-3 p-0 p-md-3"
              control={
                <Checkbox
                  color="success"
                  name={"is_allowed_user"}
                  defaultChecked
                  onChange={(e) => {
                    formData.is_allowed_user = e.target.checked;
                  }}
                />
              }
              label={
                "إذا كنت تريد أن يتمكن المستخدم من الوصول إلى البيانات ، فيرجى التحقق من هذا الخيار"
              }
            />
          ) : (
            <></>
          )}

          {isAdminUser && (
            <div className="py-3 px-2 d-flex align-self-end">
              <Button
                type="submit"
                variant="contained"
                color="success"
                sx={{ textTransform: "none" }}
              >
                {pathname.includes("admin") ? "حفظ البيانات" : "تعديل البيانات"}
              </Button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default LicenesDataPage;
