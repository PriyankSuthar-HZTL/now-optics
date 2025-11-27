import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import ImportTable from "./import";

const ImportSetup = () => {
  return (
    <SnackBarProvider>
      <ImportTable />
    </SnackBarProvider>
  );
};

export default ImportSetup;
