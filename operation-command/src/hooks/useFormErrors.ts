import { FormErrorActions, FormErrorType } from "@/types/packingSlip.types";
import { useReducer } from "react";

const useFormErrors = <T>(initialState: FormErrorType<T>) => {
  function reducer(state: FormErrorType<T>, action: FormErrorActions<T>) {
    switch (action.type) {
      case "UPDATE":
        return {
          ...state,
          [action.key]: action.value,
        };
      case "RESET":
        return initialState;
      case "CLEAR":
        const stateCopy = { ...state };
        for (let key in stateCopy) {
          if (action.key.includes(key)) {
            stateCopy[key] = {
              error: false,
              message: "",
            };
          }
        }
        return stateCopy;
    }
  }

  const [state, dispatch] = useReducer(reducer, initialState);

  return { state, dispatch };
};

export default useFormErrors;
