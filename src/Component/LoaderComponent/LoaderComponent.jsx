import styles from "./LoaderComponent.module.css";
import { Box } from "@mui/material";

const LoaderComponent = ({ height = "calc(100vh - 80px)" }) => {
  return (
    <Box
      sx={{
        width: "100%",
        height: height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span className={styles.loader}></span>
    </Box>
  );
};

export default LoaderComponent;
