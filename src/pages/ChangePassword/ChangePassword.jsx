import Box from "@mui/material/Box";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import { Button, IconButton } from "@mui/material";
import { Key, VisibilityOff, Visibility } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import LoaderComponent from "../../Component/LoaderComponent/LoaderComponent";
import WaitingLoader from "../../Component/WaitingLoader/WaitingLoader";
import { backEndBaseUrl } from "../../Context/GlobalContext";

const ChangePasswordForm = () => {
  const navigate = useNavigate();
  const inputsList = [
    {
      label: "Current Password",
      name: "old_password",
      icon: <Key />,
    },
    {
      label: "New Password",
      name: "new_password",
      icon: <Key />,
    },
    {
      label: "Re Enter New Password",
      name: "re_new_password",
      icon: <Key />,
    },
  ];

  const initialInputs = {
    old_password: "",
    new_password: "",
    re_new_password: "",
  };

  const [isVisiblePassword, setIsVisiblePassword] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState({ status: false, message: "" });
  const [formData, setFormData] = useState({ ...initialInputs });

  useEffect(() => {
    setIsLoading(false);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    inputsList.map(({ name }) => {
      formData[name] = e.target[name].value;
    });
    changeUserPassword();
  };

  async function changeUserPassword() {
    const token = await JSON.parse(localStorage.getItem("AdminToken"));
    await fetch(`${backEndBaseUrl}/auth/change-password?token=${token}`, {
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
        setIsLoading(false);

        setErrorMsg({
          status: result.status == "success" ? true : false,
          message: result.message,
        });

        if (result.status == "success") {
          setTimeout(() => {
            navigate("/admin/new-license");
          }, 3000);
        }
      })
      .catch((error) => console.log(error, "error"));
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <div>
        <Box mx={5} sx={{ "& > :not(style)": { m: 1 } }}>
          <form className="py-2" onSubmit={handleSubmit}>
            {errorMsg.status && <WaitingLoader />}
            {errorMsg.message && (
              <div
                className={`alert alert-${
                  errorMsg.status ? "success" : "danger"
                }`}
              >
                {errorMsg.message}
              </div>
            )}
            {inputsList.map((input) => (
              <TextField
                key={input.name}
                sx={{
                  ".Mui-focused": {
                    "& .MuiSvgIcon-root": {
                      color: "#07706d",
                    },
                  },
                }}
                fullWidth
                color="success"
                margin="normal"
                defaultValue=""
                label={input.label}
                name={input.name}
                type={isVisiblePassword ? "text" : "password"}
                required
                InputLabelProps={{
                  shrink: true,
                }}
                InputProps={{
                  startAdornment: input.name !== "re_new_password" && (
                    <InputAdornment position="start">
                      {input.icon}
                    </InputAdornment>
                  ),
                  endAdornment: input.name == "old_password" && (
                    <IconButton
                      onClick={() => {
                        setIsVisiblePassword(!isVisiblePassword);
                      }}
                    >
                      {isVisiblePassword ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
                  ),
                }}
              />
            ))}

            <Box sx={{ display: "flex", alignItems: "flex-end" }}>
              {isLoading ? (
                <LoaderComponent height="100px" />
              ) : (
                <Button
                  variant="contained"
                  color="warning"
                  type="submit"
                  sx={{
                    bgcolor: "#07706d",
                    marginY: "10px",
                    marginX: "auto",
                    textTransform: "none",
                  }}
                >
                  Change Password
                </Button>
              )}
            </Box>
          </form>
        </Box>
      </div>
      <div
        style={{
          backgroundColor: "#07706d",
          minHeight: "100vh",
          width: "70%",
          display: "flex",
          alignItems: "center",
        }}
      >
        <img
          src={"/logo.svg"}
          alt="Logo"
          style={{ width: "100%", padding: "20px" }}
          className="me-3 img"
        />
      </div>
    </div>
  );
};

export default ChangePasswordForm;
