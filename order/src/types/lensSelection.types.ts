export interface StepperDataDTO {
  StepId: number;
  StepNo: number;
  StepTitle: string;
  StepHeading: string;
}

export interface VooToolDataDTO {
  leftOcHt: string | undefined | null;
  rightOcHt: string | undefined | null;
  leftPd: string | undefined | null;
  rightPd: string | undefined | null;
  leftSegHt: string | undefined | null;
  rightSegHt: string | undefined | null;
}
