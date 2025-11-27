import { ISD_CODES_ARRAY } from "@/constants/ringCentral.constants";
import { v4 as getUniqueId } from "uuid";

export default getUniqueId;

export function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

// Function to remove ISD code from a single phone number
export function removeISDCode(phoneNumber: string) {
  // Iterate over each ISD code and remove if it matches
  for (const code of ISD_CODES_ARRAY) {
    if (phoneNumber.startsWith(code)) {
      return phoneNumber.slice(code.length); // Remove the ISD code
    }
  }
  return phoneNumber;
}


