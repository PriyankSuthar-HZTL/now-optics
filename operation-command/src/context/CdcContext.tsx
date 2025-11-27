import { CDCContextType } from "@/types/packingSlip.types";
import { createContext } from "react";

export const CdcContext = createContext<CDCContextType>({
    isCDCUser : false,
});
