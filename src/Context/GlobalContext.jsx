import { createContext, useEffect, useState } from "react";
export const GlobalContext = createContext(0);

export const frontEndBaseUrl = "https://apps-balady-gov-sa-eservices-request-public-building-data.vercel.app/";
export const backEndBaseUrl = "https://user-license-api.onrender.com";

const GlobalContextProvider = (props) => {
  const [isAdminUser, setIsAdminUser] = useState(true);

  useEffect(() => {
    checkLoggedUserAuth();
  }, []);

  async function checkLoggedUserAuth() {
    const savedToken = JSON.parse(localStorage.getItem("AdminToken"));
    await fetch(`${backEndBaseUrl}/auth`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        token: savedToken,
      }),
    })
      .then((response) => response.json())
      .then((result) => {
        if (result.status == "error") {
          setIsAdminUser(false);
        } else {
          setIsAdminUser(true);
        }
      })
      .catch((error) => console.log(error, "error"));
  }

  return (
    <GlobalContext.Provider
      value={{ isAdminUser, setIsAdminUser, checkLoggedUserAuth }}
    >
      {props.children}
    </GlobalContext.Provider>
  );
};

export default GlobalContextProvider;
