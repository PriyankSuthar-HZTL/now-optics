import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import React from "react";
import DistributionCenter from "./DistributionCenter";

function DcSetup() {
  return (
    <SnackBarProvider>
      <DistributionCenter />
    </SnackBarProvider>
  );
}

export default DcSetup;
