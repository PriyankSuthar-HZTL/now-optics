import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

function useDisplaySnackbar() {
  const { showSnackBar } = useSnackBar();
  const displaySnackbar = (
    message: string,
    severity: "success" | "error" | "info" | "warning"
  ) => {
    showSnackBar(message, severity);
  };
  return { displaySnackbar };
}

export default useDisplaySnackbar;
