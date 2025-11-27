import { SnackBarProvider } from "@/context/SnackbarContext";
import React from "react";
import OperationCommand from "./OperationCommand";

const OperationCommandCenter = () => {
  return (
    <SnackBarProvider>
      <OperationCommand />
    </SnackBarProvider>
  );
};

export default OperationCommandCenter;
