import Box from "@mui/material/Box";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import { Button, IconButton } from "@mui/material";
import { Key, Person, VisibilityOff, Visibility } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import LoaderComponent from "../../Component/LoaderComponent/LoaderComponent";
import { backEndBaseUrl, GlobalContext } from "../../Context/GlobalContext";

const Login = () => {
  const inputsList = [
    {
      label: "User Name",
      name: "username",
      type: "email",
      icon: <Person />,
    },
    {
      label: "Password",
      name: "password",
      type: "password",
      icon: <Key />,
    },
    {
      label: "Remember Me",
      name: "remember",
      type: "checkbox",
    },
  ];

  const navigator = useNavigate();
  const { setIsAdminUser } = useContext(GlobalContext);

  const [isVisiblePassword, setIsVisiblePassword] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    remember: true,
  });

  useEffect(() => {
    setIsLoading(false);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    inputsList.map(({ name }) => {
      formData[name] =
        name == "remember" ? e.target[name].checked : e.target[name].value;
    });

    userLogIn();
  };

  async function userLogIn() {
    await fetch(`${backEndBaseUrl}/login`, {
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
        if (result.status == "success") {
          localStorage.setItem("AdminToken", JSON.stringify(result.token));
          setIsAdminUser(true);
          navigator(`/admin/new-license`);
        } else {
          setIsAdminUser(false);
          setErrorMsg(result.message);
          setIsLoading(false);
        }
      })
      .catch((error) => console.log(error, "error"));
  }

  return isLoading ? (
    <LoaderComponent />
  ) : (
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
            {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}
            {inputsList.map((input) =>
              input.type !== "checkbox" ? (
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
                  type={
                    input.name == "password" && isVisiblePassword
                      ? "text"
                      : input.type
                  }
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        {input.icon}
                      </InputAdornment>
                    ),
                    endAdornment: input.name == "password" && (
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
              ) : (
                <FormControlLabel
                  key={input.name}
                  label={input.label}
                  fullWidth
                  control={
                    <Checkbox
                      defaultChecked
                      name={input.name}
                      sx={{
                        color: "#07706d",
                        "&.Mui-checked": {
                          color: "#07706d",
                        },
                      }}
                    />
                  }
                />
              )
            )}

            <Box sx={{ display: "flex", alignItems: "flex-end" }}>
              <Button
                variant="contained"
                color="warning"
                type="submit"
                sx={{ bgcolor: "#07706d", marginY: "10px", marginX: "auto" }}
              >
                Log In
              </Button>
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

export default Login;
