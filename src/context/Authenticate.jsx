import { useQuery } from "@tanstack/react-query";
import { createContext, useContext } from "react";
import apiRequest from "../utils/apiRequest";
import Spinner from "../UI/Spinner";
import { Navigate } from "react-router-dom";

const AuthContext = createContext();

export function Authenticate({ children }) {
  const {
    isPending,
    isError,
    data: user,
  } = useQuery({
    queryKey: ["account"],
    queryFn: async function () {
      const data = await apiRequest("account");
      return data.user;
    },
    retry: false,
  });
  if (isPending) {
    return (
      <div className="flex-center h-[100vh]">
        <Spinner />
      </div>
    );
  }

  if (isError) {
    return <Navigate to="login" />;
  }

  return <AuthContext.Provider value={user}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuthenticate() {
  const user = useContext(AuthContext);
  return user;
}
