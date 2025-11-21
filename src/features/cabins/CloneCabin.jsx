import { useQueryClient, useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import apiRequest from "../../utils/apiRequest";
import urlToFile from "../../utils/urlToFile";

export default function CloneCabin({
  tableRow,
  children,
  className,
  closeMenu,
}) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async (cloneObject) => {
      cloneObject.cabin_image = await urlToFile(cloneObject.cabin_image);
      console.log(cloneObject);
      await toast.promise(
        apiRequest("cabins", {
          method: "POST",
          headers: {
            "Content-Type": "multipart/form-data",
          },
          body: cloneObject,
        }),
        {
          loading: "Creating a copy of the existing cabin…",
          success: "Successfully duplicated the cabin configuration.",
          error: "Failed to duplicate the cabin. Please try again.",
        },
        {
          loading: {
            duration: 1500,
          },
          success: {
            duration: 2000,
          },
        },
      );
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
    },

    onSettled: () => {
      closeMenu();
    },
  });

  return (
    <div onClick={() => mutation.mutate(tableRow)} className={className || ""}>
      {children}
    </div>
  );
}
