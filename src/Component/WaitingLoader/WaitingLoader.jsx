import styles from "./WaitingLoader.module.css";
import { Box } from "@mui/material";

const WaitingLoader = () => {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "7px",
      }}
    >
      <span className={styles.loader}>Please Wait</span>
    </Box>
  );
};

export default WaitingLoader;
