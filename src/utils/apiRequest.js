// import toast from "react-hot-toast";
// import { redirect } from "./redirect";
import objectToFormData from "./objectToFormData";

export default async function apiRequest(path, options = {}) {
  const token = localStorage.getItem("token");

  const fetchOptions = {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  };

  if (token) {
    fetchOptions.headers.Authorization = `Bearer ${token}`;
  }

  if (
    options.body &&
    fetchOptions.method !== "GET" &&
    fetchOptions.headers["Content-Type"] === "application/json"
  ) {
    fetchOptions.body = JSON.stringify(options.body);
  }

  if (
    options.body &&
    fetchOptions.method !== "GET" &&
    fetchOptions.headers["Content-Type"] === "multipart/form-data"
  ) {
    fetchOptions.body = objectToFormData(options.body);
    delete fetchOptions.headers["Content-Type"];
  }
  const response = await fetch(
    `https://the-world-oasis-v1-backend-1.onrender.com/${path}`,
    fetchOptions,
  );

  // const response = await fetch(`http://localhost:3000/${path}`, fetchOptions);

  if (response.status === 204 && fetchOptions.method === "DELETE") {
    return "success";
  }

  const data = await response.json();

  if (data && data?.status === "fail" && data?.message.startsWith("Session")) {
    window.dispatchEvent(
      new CustomEvent("app-logout", {
        detail: {
          message: data.message,
        },
      }),
    );
    throw new Error(data.message);
  }

  if (data && (data?.status === "fail" || data?.status === "error")) {
    throw new Error(data.message);
  }

  const result = { ...data["data"], ...data };
  delete result["data"];

  return result;
}
