import { brandErrorField } from "@/constants/brand.constants";
import { DmaErrorField } from "@/constants/marketingDma.constants";
import { districtErrorField } from "@/constants/storeDistrict.constants";
import { isEmailValidRegex, onlyAlphabets, onlyAlphabetsWithSpace, socialMediaUrlRegex } from "@root/host/src/constants/common.constants";

export const isValidURL = (url: string) => {
  const isUrlValid = socialMediaUrlRegex.test(url);
  return isUrlValid;
};

const validateDescription = (description: string) => {
  if (description.trim().length === 0)
    return brandErrorField["fieldsRequiredError"]("description");
  else if (description.trim().length) {
    const isOnlyAlphabets = onlyAlphabetsWithSpace.test(description);
    if (isOnlyAlphabets === false) {
      return brandErrorField.descriptionOnlyAlphabetsError;
    }
  }
  else if (description.trim().length > 100)
    return brandErrorField["fieldMaxLengthError"]("description", 100);
  return "";
};

const validateCode = (code: string) => {
  if (code.trim().length === 0)
    return brandErrorField["fieldsRequiredError"]("code");
  else if (code.trim().length > 4)
    return brandErrorField["fieldMaxLengthError"]("Code", 4);
  else if (code.trim().length) {
    const isOnlyAlphabets = onlyAlphabets.test(code);
    if (isOnlyAlphabets === false) {
      return brandErrorField.codeOnlyAlphabetsError;
    }
  }
  return "";
};

export const validateLogoPath = (logoPath: string) => {
  if (logoPath.trim().length === 0)
    return brandErrorField["fieldsRequiredError"]("logo path");
  else if (logoPath.trim().length > 2000)
    return brandErrorField["fieldMaxLengthError"]("logo path", 2000);
  return "";
};

export const validateSmallLogoPath = (smallLogoPath: string) => {
  if (smallLogoPath.trim().length === 0)
    return brandErrorField["fieldsRequiredError"]("small logo path");
  else if (smallLogoPath.trim().length > 2000)
    return brandErrorField["fieldMaxLengthError"]("small logo path", 2000);
  return "";
};

export const validateEmail = (email: string) => {
  if (email.trim().length === 0)
    return brandErrorField["fieldsRequiredError"]("email");
  else if (isEmailValidRegex.test(email) === false)
    return "Please enter valid email";
  else if (email.trim().length > 1000)
    return brandErrorField["fieldMaxLengthError"]("email", 1000);
  return "";
};

export const validatePassword = (password: string) => {
  if (password.trim().length === 0) return "Please enter password";
  else if (password.trim().length < 6)
    return brandErrorField.passwordLengthError;
  return "";
};

export const validateWebsiteUrl = (websiteUrl: string) => {
  if (websiteUrl.trim().length > 2000)
    return brandErrorField["fieldMaxLengthError"]("Website Url", 2000);
  else if (isValidURL(websiteUrl) === false)
    return brandErrorField["fieldsUrlError"]("Website url");
  return "";
};

export const validateFacebookUrl = (facebookUrl: string) => {
  if (facebookUrl.trim().length > 2000)
    return brandErrorField["fieldMaxLengthError"]("Facebook Url", 2000);
  else if (isValidURL(facebookUrl) === false)
    return brandErrorField["fieldsUrlError"]("Facebook url");
  return "";
};

export const validateInstagramUrl = (instagramUrl: string) => {
  if (instagramUrl.trim().length > 2000)
    return brandErrorField["fieldMaxLengthError"]("Instagram Url", 2000);
  else if (isValidURL(instagramUrl) === false)
    return brandErrorField["fieldsUrlError"]("Instagram url");
  return "";
};

export const validateYoutubeUrl = (youtubeUrl: string) => {
  if (youtubeUrl.trim().length > 2000)
    return brandErrorField["fieldMaxLengthError"]("Youtube Url", 2000);
  else if (isValidURL(youtubeUrl) === false)
    return brandErrorField["fieldsUrlError"]("Youtube url");
  return "";
};

export const validateReceiptHeaderUrl = (receiptHeaderUrl: string) => {
  if (receiptHeaderUrl.trim().length > 2000)
    return brandErrorField["fieldMaxLengthError"]("Receipt Header Url", 2000);
  else if (isValidURL(receiptHeaderUrl) === false)
    return brandErrorField["fieldsUrlError"]("Receipt header url");
  return "";
};

export const validateReceiptFooterUrl = (receiptFooterUrl: string) => {
  if (receiptFooterUrl.trim().length > 2000)
    return brandErrorField["fieldMaxLengthError"]("Receipt Footer Url", 2000);
  else if (isValidURL(receiptFooterUrl) === false)
    return brandErrorField["fieldsUrlError"]("Receipt footer url");
  return "";
};

export const validateEmailUsername = (emailUsername: string) => {
  if (emailUsername.trim().length === 0)
    return brandErrorField["fieldsRequiredError"]("email username");
  else if (emailUsername.trim().length > 1000)
    return brandErrorField["fieldMaxLengthError"]("email username", 1000);
  return "";
};

const validateDmaDescription = (description: string) => {
  if (description.trim().length === 0)
    return DmaErrorField["fieldsRequiredError"]("description");
  else if (description.trim().length) {
    const isOnlyAlphabets = onlyAlphabetsWithSpace.test(description);
    if (isOnlyAlphabets === false) {
      return DmaErrorField.descriptionOnlyAlphabetsError;
    }
  }
  else if (description.trim().length > 500)
    return DmaErrorField["fieldMaxLengthError"]("Description", 500);
  return "";
};

const validateDmaCode = (code: string) => {
  if (code.trim().length === 0)
    return DmaErrorField["fieldsRequiredError"]("code");
  else if (code.trim().length) {
    const isOnlyAlphabets = onlyAlphabets.test(code);
    if (isOnlyAlphabets === false) {
      return DmaErrorField.codeOnlyAlphabetsError;
    }
  }
  else if (code.trim().length > 500)
    return DmaErrorField["fieldMaxLengthError"]("Code", 500);
  return "";
};

const validateDistrictDescription = (description: string) => {
  if (description.trim().length === 0)
    return districtErrorField["fieldsRequiredError"]("description");
  else if (description.trim().length > 100)
    return DmaErrorField["fieldMaxLengthError"]("Description", 100);
  return "";
};

const validateDistrictNumber = (districtNumber: string) => {
  if (districtNumber.trim().length === 0)
    return districtErrorField["fieldsRequiredError"]("district number");
  else if (districtNumber.trim().length > 100)
    return DmaErrorField["fieldMaxLengthError"]("District number", 100);
  return "";
}

export const brandValidation = {
  description: validateDescription,
  code: validateCode,
  logoPath: validateLogoPath,
  smallLogoPath: validateSmallLogoPath,
  email: validateEmail,
  websiteUrl: validateWebsiteUrl,
  facebookUrl: validateFacebookUrl,
  instagramUrl: validateInstagramUrl,
  youtubeUrl: validateYoutubeUrl,
  receiptHeaderUrl: validateReceiptHeaderUrl,
  receiptFooterUrl: validateReceiptFooterUrl,
  emailUsername: validateEmailUsername,
};

export const marketingDmaValidation = {
  description: validateDmaDescription,
  code: validateDmaCode,
};

export const districtValidation = {
  description: validateDistrictDescription,
  districtNumber: validateDistrictNumber,
};
