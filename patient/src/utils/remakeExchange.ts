import { remakeReasonDTO } from "@/types/exchangeMenu.types";
import {
  ExchangeReasonOption,
  ExchangeTypeOption,
} from "@/types/orderTab.types";

export const getExchangeType = (
  exchangeTypeOptions: ExchangeTypeOption[],
  exchangeReasonOptions: ExchangeReasonOption[] | remakeReasonDTO[]
) => {
  return exchangeTypeOptions?.filter(
    (type) =>
      !!exchangeReasonOptions?.find(
        (reason) => reason?.RemakeTypeId === type?.Id
      )
  );
};

export const getExchangeReason = (
  exchangeReasonOptions: ExchangeReasonOption[] | remakeReasonDTO[],
  selectedTypeId: number
) => {
  return exchangeReasonOptions?.filter(
    (reason) => reason?.RemakeTypeId?.toString() === selectedTypeId?.toString()
  );
};
