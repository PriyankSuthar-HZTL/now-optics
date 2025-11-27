import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import LicenseInformation from "../LicenseInformation";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

describe("License Infor", () => {
  

  it("test License Information render correctly", () => {
    render(<SnackBarProvider><LicenseInformation /></SnackBarProvider>);
  });

 

  
});
