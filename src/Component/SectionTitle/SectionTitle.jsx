import React from "react";
import styles from "./SectionTitle.module.css";

const SectionTitle = ({ title }) => {
  return (
    <div className="my-2 mx-md-2 my-4 pt-2 px-md-2">
      <h3 className={styles.sectionTitle}>{title}</h3>
    </div>
  );
};

export default SectionTitle;
