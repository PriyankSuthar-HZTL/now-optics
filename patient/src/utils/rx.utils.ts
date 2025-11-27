import dayjs from "dayjs";
import { ACCEPTED_PRESCRIPTION_FORMATS } from "@root/host/src/constants/common.constants";

export const isRxPaperCaptureMandatory = (
  patientListFromConfig: string[],
  patientId: string
) => {
  if (patientListFromConfig.includes(patientId)) {
    return false;
  }
  return true;
};

export const isValidFile = (file: File): Promise<boolean> => {
  return new Promise((resolve) => {
    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        const bytes = new Uint8Array(reader.result as ArrayBuffer);
        const jpegHeader = [0xff, 0xd8];
        const jpegFooter = [0xff, 0xd9];
        const pngHeader = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
        const pdfHeader = [0x25, 0x50, 0x44, 0x46]; // PDF files start with %PDF

        // Check JPEG
        if (
          bytes.length > 2 &&
          bytes.slice(0, 2).every((byte, i) => byte === jpegHeader[i]) &&
          bytes.slice(-2).every((byte, i) => byte === jpegFooter[i])
        ) {
          resolve(true);
          return;
        }

        // Check PNG
        if (
          bytes.length > 8 &&
          bytes.slice(0, 8).every((byte, i) => byte === pngHeader[i])
        ) {
          resolve(true);
          return;
        }

        // Check PDF
        if (
          bytes.length > 4 &&
          bytes.slice(0, 4).every((byte, i) => byte === pdfHeader[i])
        ) {
          resolve(true);
          return;
        }

        resolve(false);
      };

      reader.onerror = () => {
        resolve(false);
      };

      reader.readAsArrayBuffer(file);
    } else {
      resolve(false);
    }
  });
};

export const isValidRxExpiryDate = (
  expiryDate: string | dayjs.Dayjs | null,
  isRxRenewalFlow: boolean | undefined,
  expiryDateLimit: number
): boolean => {
  if (!expiryDate || expiryDate === "") {
    return false;
  }
  if (isRxRenewalFlow) {
    return (
      dayjs(expiryDate).isValid() &&
      expiryDate < dayjs() &&
      expiryDate > dayjs().subtract(expiryDateLimit, "year")
    );
  } else {
    return (
      dayjs(expiryDate).isValid() &&
      expiryDate < dayjs().add(expiryDateLimit, "year") &&
      expiryDate > dayjs()
    );
  }
};

export const getMinDateForRxExpiry = (
  isRxRenewalFlow: boolean | undefined,
  expiryDateLimit: number
) => {
  if (isRxRenewalFlow) {
    return dayjs().subtract(expiryDateLimit, "year");
  } else {
    return dayjs();
  }
};

export const getMaxDateForRxExpiry = (
  isRxRenewalFlow: boolean | undefined,
  expiryDateLimit: number
) => {
  if (isRxRenewalFlow) {
    return dayjs();
  } else {
    return dayjs().add(expiryDateLimit, "year");
  }
};

export const isRxFileValid = (file: File, userType: string) => {
  const errorObject = {
    error: false,
    message: "",
  };
  const maxSizeBytes = userType ? 5 * 1024 * 1024 : 1 * 1024 * 1024;
  if (
    !ACCEPTED_PRESCRIPTION_FORMATS.includes(
      "." + file.name.split(".").pop()?.toLowerCase()
    ) ||
    !isValidFile(file)
  ) {
    errorObject.error = true;
    errorObject.message =
      "Invalid file format. Please upload a valid file format.";
  }
  if (file.size > maxSizeBytes) {
    errorObject.error = true;
    errorObject.message = `Please upload a file of size less than ${
      userType ? 5 : 1
    } MB`;
  }
  return errorObject;
};

export const getBase64FromFile = (file: File): Promise<string> => {
  return new Promise((resolve) => {
    const reader = new FileReader();

    reader.onload = () => {
      resolve(reader.result as string);
    };

    reader.onerror = () => {
      resolve("");
    };

    reader.readAsDataURL(file);
  });
};

function isTruthyValue(value?: number | string | null) {
  if (!value) return false;

  if (typeof value === "string") {
    if (value.trim() === "") return false;
    const num = parseFloat(value);
    if (!isNaN(num) && num === 0) return false;
  }

  return true;
}

export const formatRxValue = ({
  value,
  isDecimal = false,
  addPositiveOrNegativeSymbol = false,
  returnEmptyOnNoValue = false,
}: {
  value?: number | string | null;
  isDecimal?: boolean;
  addPositiveOrNegativeSymbol?: boolean;
  returnEmptyOnNoValue?: boolean;
}) => {
  return returnEmptyOnNoValue && !isTruthyValue(value)
    ? ""
    : isNaN(parseFloat(value + ""))
    ? typeof value === "string" && value.trim()
      ? value
      : addPositiveOrNegativeSymbol
      ? isDecimal
        ? "+0.00"
        : "+0"
      : isDecimal
      ? "0.00"
      : "0"
    : addPositiveOrNegativeSymbol
    ? (value as number) < 0
      ? (value as number).toFixed(isDecimal ? 2 : 0)
      : `+${(value as number).toFixed(isDecimal ? 2 : 0)}`
    : Math.abs(value as number).toFixed(isDecimal ? 2 : 0);
};
