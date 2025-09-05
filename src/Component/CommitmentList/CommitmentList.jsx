import React from "react";
import SectionTitle from "../SectionTitle/SectionTitle";
import { commitmentListData } from "./ConstantDataList";

const CommitmentList = () => {
  return (
    <div
      style={{
        backgroundColor: "#fff",
      }}
    >
      <SectionTitle title={"التعهدات"} />
      <div className="px-md-3">
        <div
          className="py-4 rounded-2 shadow-sm"
          style={{
            backgroundColor: "rgba(150,150,150,0.1)",
          }}
        >
          <ul className="px-md-5 px-4" style={{ listStyleType: "circle" }}>
            {commitmentListData.map((item, index) => (
              <li key={`commit-${index}`} className="py-1">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CommitmentList;
