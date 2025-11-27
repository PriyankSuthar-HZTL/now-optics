import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import ContactLensRebatesSetup from "./contactLensRebates";

const ContactLensRebates = () => {
  return (
    <SnackBarProvider>
      <ContactLensRebatesSetup />
    </SnackBarProvider>
  );
};

export default ContactLensRebates;
