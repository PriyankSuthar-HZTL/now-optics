import { errorMessage } from "@/constants/messages.constants";
import { TEMPLATE_PATTERN } from "@/constants/regex.constants";

export const isValidEmail = (value: string) => {
  if (TEMPLATE_PATTERN.test(value)) return "";
  return errorMessage.INVALID_EMAIL;
};

export const isEmpty = (value: string, keyName: string = "") => {
  if (value.trim().length < 1) {
    switch (keyName) {
      case "SMS Content":
        return errorMessage.REQUIRED_SMS_CONTENT;
      default:
        return errorMessage.REQUIRED;
    }
  }
  return "";
};
