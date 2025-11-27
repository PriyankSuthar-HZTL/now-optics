import { StoreDetails } from "@/types/packingSlip.types";
import { createContext } from "react";

export const StoreContext = createContext<StoreDetails | null>(null);
