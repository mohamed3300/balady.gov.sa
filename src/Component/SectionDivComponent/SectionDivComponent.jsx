import React, { useContext } from "react";
import TextFeildComponent from "../TextFeildComponent/TextFeildComponent";
import { GlobalContext } from "../../Context/GlobalContext";
import SectionTitle from "../SectionTitle/SectionTitle";

const SectionDivComponent = ({ title, dataList, formData }) => {
  const { isAdminUser } = useContext(GlobalContext);
  return (
    <section>
      <SectionTitle title={title} />
      <div className="d-flex flex-wrap" style={{}}>
        {dataList.map((input) =>
          !formData[input.name] && !isAdminUser ? (
            <></>
          ) : (
            <TextFeildComponent
              key={input.name}
              input={input}
              formData={formData}
            />
          )
        )}
      </div>
    </section>
  );
};

export default SectionDivComponent;
