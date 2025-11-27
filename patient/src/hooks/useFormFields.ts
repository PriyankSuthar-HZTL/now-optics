import { FORM_ACTIONS } from "../constants/patientForms.constants";
import { FormReducer, UseCustomFormProps } from "../types/Form.types";
import { useReducer } from "react";

export function useForm<FormValues>({
  initialValues,
  onSubmit,
  validate = () => ({} as Record<keyof FormValues, string>),
}: UseCustomFormProps<FormValues>) {
  const [state, dispatch] = useReducer<FormReducer<FormValues>>(
    (prevState, action) => {
      switch (action.type) {
        case FORM_ACTIONS.SET_VALUE:
          return {
            ...prevState,
            values: {
              ...prevState.values,
              [action.field]: action.value,
            },
          };
        case FORM_ACTIONS.SET_ERROR:
          return {
            ...prevState,
            errors: action.errors,
          };
        case FORM_ACTIONS.SET_SUBMIT:
          return {
            ...prevState,
            isSubmitting: action.isSubmitting,
          };
        case FORM_ACTIONS.ADD_FIELD:
          return {
            ...prevState,
            values: {
              ...prevState.values,
              [action.key]: action.value,
            },
          };
        case FORM_ACTIONS.SET_FORM_VALUES:
          return {
            ...prevState,
            values : action.value
          }
        default:
          return prevState;
      }
    },
    {
      values: initialValues,
      errors: {} as Record<keyof FormValues, string>,
      isSubmitting: false,
    }
  );

  const handleValueChange = (field: keyof FormValues, value: string | number) => {
    dispatch({ type: FORM_ACTIONS.SET_VALUE, field, value });
  };

  const handleAddField = (key: string, value: string | number) => {
    dispatch({ type: FORM_ACTIONS.ADD_FIELD, key, value });
  };

  const handleSubmit = async (event?: React.FormEvent<HTMLFormElement>) => {
    event?.preventDefault();

    const errors = validate(state.values);

    if (Object.keys(errors).length > 0) {
      dispatch({ type: FORM_ACTIONS.SET_ERROR, errors });
    } else {
      dispatch({ type: FORM_ACTIONS.SET_SUBMIT, isSubmitting: true });

      try {
        await onSubmit(state.values);
        dispatch({ type: FORM_ACTIONS.SET_SUBMIT, isSubmitting: false });
      } catch (error) {
        dispatch({ type: FORM_ACTIONS.SET_SUBMIT, isSubmitting: false });
      }
    }
  };

  return {
    values: state.values,
    errors: state.errors,
    isSubmitting: state.isSubmitting,
    handleValueChange,
    handleSubmit,
    handleAddField,
  };
}
