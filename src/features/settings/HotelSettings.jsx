import { useForm } from "react-hook-form";
import FormLabel from "../../UI/FormLabel";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import apiRequest from "./../../utils/apiRequest";

export default function HotelSettings() {
  const { register, reset } = useForm();

  const queryClient = useQueryClient();
  const { isLoading } = useQuery({
    queryKey: ["settings"],
    queryFn: async () => {
      const { settings } = await apiRequest("settings");
      reset(settings);
      return settings;
    },
  });

  const mutation = useMutation({
    mutationFn: async function (data) {
      const { settings } = await apiRequest("settings", {
        method: "PATCH",
        body: data,
      });
      return settings;
    },
    onSuccess: () => {
      toast.success("Your changes have been saved.");
    },
    onError: () => {
      toast.error("Unable to save your changes at the moment.");
    },
    onSettled: () => {
      queryClient.invalidateQueries(["settings"]);
    },
  });

  function onBlurHandler(e) {
    mutation.mutate({ [e.target.name]: e.target.value });
  }

  return (
    <div className="mt-8 space-y-3 rounded-md bg-white p-9 shadow">
      <form className="space-y-3">
        <FormLabel
          label="Minimum nights/booking"
          ratio="3:4"
          args={{
            label: { className: "text-slate-700  text-md" },
            input: {
              disabled: isLoading || mutation.isPending,
              type: "number",
              className: "font-sono",
              ...register("minNights", {
                onBlur: onBlurHandler,
              }),
            },
          }}
        />
        <FormLabel
          label="Maximum nights/booking"
          ratio="3:4"
          args={{
            label: { className: "text-slate-700  text-md" },
            input: {
              type: "number",
              className: "font-sono",
              disabled: isLoading || mutation.isPending,
              ...register("maxNights", {
                onBlur: onBlurHandler,
              }),
            },
          }}
        />
        <FormLabel
          label="Breakfast price"
          ratio="3:4"
          args={{
            label: { className: "text-slate-700  text-md" },
            input: {
              type: "number",
              className: "font-sono",
              disabled: isLoading || mutation.isPending,
              ...register("breakfastPrice", {
                onBlur: onBlurHandler,
              }),
            },
          }}
        />
      </form>
    </div>
  );
}
