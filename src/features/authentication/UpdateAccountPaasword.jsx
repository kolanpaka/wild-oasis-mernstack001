import FormLabel from "../../UI/FormLabel";
import Button from "../../UI/Button";
import { MdLockPerson } from "react-icons/md";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import apiRequest from "../../utils/apiRequest";

export default function UpdateAccountPassword() {
  const { register, handleSubmit, reset } = useForm();
  const mutation = useMutation({
    mutationFn: async function (data) {
      console.log(data);
      const updatedResponse = await apiRequest("account/update-password", {
        method: "PATCH",
        body: data,
      });

      return updatedResponse;
    },
    onSuccess: (updatedResponse) => {
      console.log("updatedResponse", updatedResponse);
      localStorage.setItem("token", updatedResponse.token);
      toast.success("All set! Your password has been changed", {
        icon: "🗝️",
        duration: 2500,
      });
      reset();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return (
    <div className="mt-6 pb-12">
      <h2 className="flex w-fit items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-2 text-lg font-bold text-slate-700 shadow">
        <MdLockPerson className="text-3xl" /> Update password
      </h2>
      <div className="mt-3.5 space-y-3 rounded-lg bg-white p-9 shadow shadow-slate-400">
        <form
          className="space-y-3"
          onSubmit={handleSubmit((data) => mutation.mutate(data))}
        >
          {/* <FormLabel label="New password (min 8 chars)" ratio="3:4:3" gap={3} />
          <FormLabel label="Confirm password" ratio="3:4:3" gap={3} /> */}
          <FormLabel
            label="Current Password"
            ratio="3:4:4"
            args={{
              label: { className: "text-slate-700 text-md" },
              input: {
                disabled: mutation.isPending,
                type: "password",
                ...register("oldPassword"),
              },
            }}
          />
          <FormLabel
            label="New password"
            ratio="3:4:3"
            args={{
              label: { className: "text-slate-700  text-md" },
              input: {
                disabled: mutation.isPending,
                type: "password",
                ...register("newPassword"),
              },
            }}
          />

          <div className="mt-4 flex justify-end gap-4">
            <Button
              className="border-2 border-slate-200 text-slate-700"
              type="reset"
            >
              Cancel
            </Button>
            <Button className="bg-indigo-700 font-bold text-white enabled:hover:bg-indigo-800">
              Update Password
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
