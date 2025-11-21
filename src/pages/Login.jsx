import Grid, { Col } from "../UI/Grid";
import Logo from "../UI/Logo";
import FormLabel from "../UI/FormLabel";
import Button from "../UI/Button";

import { BiLoaderAlt } from "react-icons/bi";
import { useMutation } from "@tanstack/react-query";
import apiRequest from "../utils/apiRequest";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { register, handleSubmit } = useForm({
    defaultValues: { email: "bob.admin@example.com", password: "Admin@3165" },
  });
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: async function (singInDetails) {
      const responseData = await apiRequest("auth/signIn", {
        method: "POST",
        body: singInDetails,
      });
      const { role } = responseData.user;
      if (role !== "admin" && role) {
        throw new Error("Unable to log you in as an admin");
      }

      return responseData;
    },
    onSuccess: function (data) {
      localStorage.setItem("token", data.token);
      navigate("/dashboard?duration=7");
      toast.success("You're all set! Successfully logged in", {
        icon: "😊",
        duration: 4000,
        id: "login_Success",
      });
    },
    onError: function (error) {
      toast.error(error.message, {
        id: "login_Error",
      });
    },
  });

  return (
    <Grid className="h-[100vh] place-items-center bg-[#F9FAFB]">
      <Col className="w-[100%] max-w-[480px]">
        <div className="space-y-6">
          <div>
            <Logo className="m-auto w-[34%]" />
          </div>
          <h1 className="heading text-center font-bold">
            Log in to your account
          </h1>

          <div className="mt-8 space-y-3 rounded-md bg-white p-9 shadow">
            <form
              className="space-y-3"
              onSubmit={handleSubmit((data) => {
                mutation.mutate(data);
              })}
            >
              <FormLabel
                label="Email address"
                ratio="12:12"
                gap="3"
                args={{
                  label: { className: "tracking-tight font-slate-700" },
                  input: {
                    autoFocus: "true",
                    disabled: mutation.isPending,
                    ...register("email"),
                  },
                }}
              />
              <FormLabel
                label="Password"
                ratio="12:12"
                gap="3"
                args={{
                  input: {
                    type: "password",
                    disabled: mutation.isPending,
                    ...register("password"),
                  },
                  label: {
                    className: "tracking-tight font-slate-700",
                  },
                }}
              />
              <div>
                <Button className="mt-4 w-full bg-indigo-700 py-3.5 text-white enabled:hover:bg-indigo-800">
                  {mutation.isPending ? (
                    <div>
                      <BiLoaderAlt className="animate-rotate m-auto text-2xl" />
                    </div>
                  ) : (
                    <span className="text-xl">Log In</span>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </Col>
    </Grid>
  );
}
