import toast from "react-hot-toast";

export const toastSuccess = (msg) => toast.success(msg);
export const toastError = (msg) => toast.error(msg);
export const toastWarning = (msg) => toast(msg, { type: "warning" });
export const toastInfo = (msg) => toast(msg, { type: "info" });

export const toastLoading = (msg) => toast.loading(msg);

export const toastPromise = async (promise, messages) => {
  return toast.promise(promise, {
    loading: messages.loading || "Processing...",
    success: messages.success || "Success ✅",
    error: messages.error || "Something went wrong ❌",
  });
};
