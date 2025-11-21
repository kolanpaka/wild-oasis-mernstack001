import FormLabel from "../../UI/FormLabel";
import Button from "../../UI/Button";
import { RiAccountCircle2Fill } from "react-icons/ri";
import { BiLoaderAlt } from "react-icons/bi";
import { useAuthenticate } from "../../context/Authenticate";
import { useForm } from "react-hook-form";
import compareObj from "../../utils/compareObj";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiRequest from "../../utils/apiRequest";
import toast from "react-hot-toast";

export default function UpdateAccountDetails() {
  const user = useAuthenticate();
  const queryClient = useQueryClient();
  const { register, handleSubmit } = useForm({
    defaultValues: user,
  });

  const mutation = useMutation({
    mutationFn: async function (reqData) {
      if (reqData.profile && reqData?.profile?.length === 0) {
        delete reqData["profile"];
      }
      if (reqData.profile) {
        reqData.profile = reqData.profile[0];
      }

      const { user } = await apiRequest("account", {
        method: "PATCH",
        headers: {
          "Content-Type": "multipart/form-data",
        },
        body: reqData,
      });

      return user;
    },
    onSuccess: function () {
      queryClient.invalidateQueries({ queryKey: ["account"] });
      toast.success("Your account updated!!");
    },
    onError: function (error) {
      toast.error(error.message);
    },
  });

  return (
    <div className="mt-8">
      <h2 className="flex w-fit items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-2 text-lg font-bold text-slate-700 shadow">
        <RiAccountCircle2Fill className="text-3xl" /> Update user data
      </h2>
      <div className="mt-3.5 space-y-3 rounded-lg bg-white p-9 shadow shadow-slate-400">
        <form
          className="space-y-3"
          onSubmit={handleSubmit(function (data) {
            mutation.mutate(compareObj(user, data));
          })}
        >
          <FormLabel
            label="userName"
            ratio="3:4:3"
            gap={3}
            args={{
              input: {
                disabled: mutation.isPending,
                ...register("userName"),
              },
            }}
          />
          <FormLabel
            label="Email address"
            ratio="3:4:3"
            gap={3}
            args={{
              input: {
                disabled: true,
                value: user.email,
                ...register("email"),
              },
            }}
          />
          <FormLabel
            label="Country"
            ratio="3:4:3"
            gap={3}
            args={{
              input: {
                disabled: mutation.isPending,
                defaultValue: "",
                ...register("country"),
              },
            }}
          />
          <FormLabel
            label="Country Code"
            ratio="3:4:3"
            gap={3}
            args={{
              input: {
                disabled: mutation.isPending,
                defaultValue: "",
                ...register("countryCode"),
              },
            }}
          />

          <FormLabel
            label="profile"
            ratio="3:4"
            gap={3}
            args={{
              input: {
                type: "file",
                accept: "image/*",
                className: "cursor-pointer",
                disabled: mutation.isPending,
                ...register("profile"),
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
            <Button className="flex items-center gap-1.5 bg-indigo-700 text-center font-bold text-white transition-all enabled:hover:bg-indigo-800">
              {mutation.isPending && (
                <div>
                  <BiLoaderAlt className="animate-rotate m-auto text-xl" />
                </div>
              )}
              Update Account
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
