import { SessionContextType } from "@/types/packingSlip.types";
import { createContext } from "react";


export const SessionContext = createContext<SessionContextType | null>(null);