import TextArea from "../../UI/TextArea";
import FormLabel from "../../UI/FormLabel";
import Button from "../../UI/Button";
import { HiXMark } from "react-icons/hi2";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import apiRequest from "../../utils/apiRequest";
import compareObj from "../../utils/compareObj";

export default function CabinForm({ closeModal, tableRow = {}, closeMenu }) {
  const isUpdate = Object.keys(tableRow).length !== 0;
  const { register, handleSubmit } = useForm({
    defaultValues: tableRow,
  });

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async function (reqData) {
      if (
        isUpdate &&
        reqData.cabin_image &&
        reqData?.cabin_image?.length === 0
      ) {
        delete reqData["cabin_image"];
      }
      if (reqData.cabin_image) {
        reqData.cabin_image = reqData.cabin_image[0];
      }

      const { _id: id, ...updatedData } = reqData;

      const { cabin } = await apiRequest(isUpdate ? `cabins/${id}` : "cabins", {
        method: isUpdate ? "PATCH" : "POST",
        headers: {
          "Content-Type": "multipart/form-data",
        },
        body: isUpdate ? updatedData : reqData,
      });

      console.log(cabin);

      return cabin;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
      toast.success(
        isUpdate
          ? "Your cabin details have been successfully updated."
          : "Your new cabin is ready!",
        {
          duration: 3000,
        },
      );
    },
    onError: (error) => {
      toast.error(error.message, {
        duration: 5000,
      });
    },
    onSettled: () => {
      closeModal();
      isUpdate && closeMenu();
    },
  });

  function submitHandler(data) {
    mutation.mutate(
      isUpdate ? { ...compareObj(tableRow, data), _id: tableRow._id } : data,
    );
  }

  return (
    <form
      className="relative w-[900px] space-y-3 rounded-md bg-white p-9 shadow"
      onSubmit={handleSubmit(submitHandler)}
    >
      <div
        className="absolute top-3 right-4 w-fit cursor-pointer rounded-md border-2 border-white p-1 text-2xl font-bold text-slate-700 hover:bg-slate-100 active:border-indigo-700"
        onClick={closeModal}
      >
        <HiXMark className="stroke-1" />
      </div>

      <FormLabel
        label="cabinName"
        ratio="4:4:3"
        args={{
          input: {
            disabled: mutation.isPending,
            ...register("cabin"),
          },
        }}
      />
      <FormLabel
        label="Maximum capacity"
        ratio="4:4:3"
        args={{
          input: {
            disabled: mutation.isPending,
            ...register("capacity"),
          },
        }}
      />
      <FormLabel
        label="Regular price"
        ratio="4:4:3"
        args={{
          input: {
            disabled: mutation.isPending,
            ...register("price"),
          },
        }}
      />
      <FormLabel
        label="Discount"
        ratio="4:4:3"
        args={{
          input: {
            disabled: mutation.isPending,
            type: "number",
            step: "0.01",
            ...register("Discount"),
          },
        }}
      />

      <FormLabel
        label="Upload Image"
        ratio="4:4:3"
        args={{
          input: {
            disabled: mutation.isPending,
            type: "file",
            accept: "image/*",
            className: "cursor-pointer",
            ...register("cabin_image"),
          },
        }}
      />
      <FormLabel label="Description for Cabin" ratio="4:4:3">
        <TextArea
          disabled={mutation.isPending}
          id="Description for website"
          rows="4"
          {...register("description")}
        ></TextArea>
      </FormLabel>

      <div className="mt-4 flex justify-end gap-4">
        <Button
          className="border-2 border-slate-200 text-slate-700"
          type="reset"
          disabled={mutation.isPending}
        >
          Cancel
        </Button>
        <Button
          className="bg-indigo-700 font-bold text-white enabled:hover:bg-indigo-800"
          disabled={mutation.isPending}
        >
          {isUpdate ? "Update cabin" : "Create new cabin"}
        </Button>
      </div>
    </form>
  );
}
