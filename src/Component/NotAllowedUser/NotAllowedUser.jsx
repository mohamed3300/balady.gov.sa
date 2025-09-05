import React from "react";
import { Box } from "@mui/material";

const NotAllowedUser = () => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "calc(100vh - 100px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h4>{"غير مصرح لك لعرض هذه البيانات في الوقت الحالي"}</h4>
    </Box>
  );
};

export default NotAllowedUser;
