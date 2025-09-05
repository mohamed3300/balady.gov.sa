import React, { useContext } from "react";
import TextField from "@mui/material/TextField";
import rtlPlugin from "stylis-plugin-rtl";
import { prefixer } from "stylis";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { GlobalContext } from "../../Context/GlobalContext";

const TextFeildComponent = ({
  input,
  isHidden,
  nestedName,
  formData,
  initialDataName,
}) => {
  const { isAdminUser } = useContext(GlobalContext);
  const cacheRtl = createCache({
    key: "muirtl",
    stylisPlugins: [prefixer, rtlPlugin],
  });

  return (
    <div
      className={isHidden ? "w-100" : "col-lg-6 col-md-6 col-12 px-md-3 px-0"}
    >
      <CacheProvider value={cacheRtl} className="w-100">
        <div dir="rtl" className="w-100">
          <TextField
            onChange={(e) => {
              if (initialDataName) {
                formData[initialDataName][nestedName] = e.target.value;
              } else {
                formData[input.name] = e.target.value;
              }
            }}
            type={"text"}
            label={isHidden ? null : input.label}
            name={nestedName ? nestedName : input.name}
            defaultValue={
              nestedName
                ? formData[initialDataName][nestedName]
                : formData[input.name]
            }
            margin={isHidden ? "none" : "normal"}
            variant="outlined"
            color="success"
            fullWidth
            multiline={input.name == "owner_name"}
            InputProps={{ readOnly: !isAdminUser }}
            sx={{
              ".MuiInputLabel-root": {
                color: "black",
                fontWeight: "900 !important",
              },
              ".MuiOutlinedInput-input": isHidden && {
                textAlign: "center",
              },

              "& fieldset": isHidden && { border: "none" },
            }}
            InputLabelProps={{
              shrink: true,
              style: {
                fontWeight: "900",
                borderColor: "black",
              },
            }}
          />
        </div>
      </CacheProvider>
    </div>
  );
};

export default TextFeildComponent;
