import { useLocation, useNavigate } from "react-router-dom";

export default function useCstmNavigate() {
  const navigate = useNavigate();
  const location = useLocation();

  return (to, options = {}) => {
    // If search params exist, auto-append them
    if (typeof to !== typeof 1) {
      if (location.search && !to.includes("?")) {
        to = `${to}${location.search}`;
      }
    }
    navigate(to, options);
  };
}
