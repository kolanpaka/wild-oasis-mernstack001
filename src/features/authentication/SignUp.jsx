import FormLabel from "../../UI/FormLabel";
import Button from "../../UI/Button";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import apiRequest from "./../../utils/apiRequest";
import toast from "react-hot-toast";

export default function SignUp() {
  const { register, handleSubmit, reset } = useForm();

  const mutation = useMutation({
    mutationFn: async function (adminDetails) {
      const { user } = await apiRequest("users", {
        method: "POST",
        body: adminDetails,
      });

      return user;
    },
    onSuccess: () => {
      toast.success("admin profile has been created successfully");
      reset();
    },

    onError: (error) => {
      toast.error(error.message, {
        duration: 5000,
      });
    },
  });
  function submitSignUp(data) {
    console.log(data);
    mutation.mutate(data);
  }

  return (
    <div className="mt-8 space-y-3 rounded-md bg-white p-9 shadow">
      <form className="space-y-3" onSubmit={handleSubmit(submitSignUp)}>
        <FormLabel
          label="userName"
          ratio="3:4:3"
          gap={3}
          args={{
            label: { className: "text-slate-700  text-md " },
            input: {
              disabled: mutation.isPending,
              ...register("userName"),
            },
          }}
        />
        <FormLabel
          label="Email address"
          ratio="3:4:3"
          args={{
            label: { className: "text-slate-700  text-md" },

            input: {
              disabled: mutation.isPending,
              ...register("email"),
            },
          }}
        />
        <FormLabel
          label="Password"
          ratio="3:4:4"
          args={{
            label: { className: "text-slate-700 text-md" },

            input: {
              disabled: mutation.isPending,
              type: "password",
              ...register("password"),
            },
          }}
        />
        <FormLabel
          label="Role"
          ratio="3:4:3"
          args={{
            label: { className: "text-slate-700  text-md" },
            input: {
              disabled: true,
              value: "admin",
              ...register("role"),
            },
          }}
        />
        <FormLabel
          label="Country"
          ratio="3:4:3"
          args={{
            label: { className: "text-slate-700  text-md" },
            input: {
              disabled: mutation.isPending,

              ...register("country"),
            },
          }}
        />
        <FormLabel
          label="Country Code"
          ratio="3:4:3"
          args={{
            label: { className: "text-slate-700  text-md" },
            input: {
              disabled: mutation.isPending,
              ...register("countryCode"),
            },
          }}
        />
        <div className="mt-4 flex justify-end gap-4">
          <Button
            className="border-2 border-slate-200 text-slate-700 active:border-indigo-700"
            type="reset"
          >
            Cancel
          </Button>
          <Button className="bg-indigo-700 font-bold text-white enabled:hover:bg-indigo-800">
            Create new user
          </Button>
        </div>
      </form>
    </div>
  );
}
