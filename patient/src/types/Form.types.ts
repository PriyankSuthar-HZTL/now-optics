import { FORM_ACTIONS } from "@/constants/patientForms.constants";

export type FormState<FormValues> = {
  values: FormValues;
  errors: Record<keyof FormValues, string>;
  isSubmitting: boolean;
};

export type FormAction<FormValues> =
  | { type: FORM_ACTIONS.SET_VALUE; field: keyof FormValues; value: string | number }
  | { type: FORM_ACTIONS.SET_ERROR; errors: Record<keyof FormValues, string> }
  | { type: FORM_ACTIONS.SET_SUBMIT; isSubmitting: boolean }
  | { type: FORM_ACTIONS.ADD_FIELD; key: string; value: string | number }
  | { type: FORM_ACTIONS.SET_FORM_VALUES; value : FormValues }

export type FormReducer<FormValues> = (
  state: FormState<FormValues>,
  action: FormAction<FormValues>
) => FormState<FormValues>;

export type UseCustomFormProps<FormValues> = {
  initialValues: FormValues;
  onSubmit: (values: FormValues) => Promise<void>;
  validate?: (values: FormValues) => Record<keyof FormValues, string>;
};
