import { HiXMark } from "react-icons/hi2";
import Button from "../../UI/Button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import apiRequest from "../../utils/apiRequest";

export default function DeleteCabin({ closeModal, id }) {
  console.log(id);
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async function (id) {
      await apiRequest(`cabins/${id}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["cabins"]);
      toast.success("Your cabin is no longer available", {
        duration: 4000,
      });
    },
    onError: (error) => {
      console.log(error);
      toast.error(error.message);
    },
    onSettled: () => {
      closeModal();
    },
  });
  return (
    <div className="relative w-[480px] space-y-3 rounded-md bg-white p-9 shadow">
      <div
        className="absolute top-3 right-4 w-fit cursor-pointer rounded-md border-2 border-white p-1 text-2xl font-bold text-slate-700 hover:bg-slate-100 active:border-indigo-700"
        onClick={closeModal}
      >
        <HiXMark className="stroke-1" />
      </div>
      <h3 className="text-xl font-semibold text-slate-700">Delete cabins</h3>
      <p>
        Are you sure you want to delete this cabin permanently? This action
        cannot be undone.
      </p>
      <div className="mt-4 flex justify-end gap-4">
        <Button
          className="border-2 border-slate-200 text-slate-700"
          onClick={closeModal}
          disabled={mutation.isPending}
        >
          Cancel
        </Button>
        <Button
          className="bg-red-700 font-bold text-white enabled:hover:bg-red-800"
          onClick={() => mutation.mutate(id)}
          disabled={mutation.isPending}
        >
          Delete
        </Button>
      </div>
    </div>
  );
}
