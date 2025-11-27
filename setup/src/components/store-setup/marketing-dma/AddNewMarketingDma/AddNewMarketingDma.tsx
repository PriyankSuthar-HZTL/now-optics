import * as React from "react";
import dynamic from "next/dynamic";

import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import {
  AddNewMarketingDmaFormDTO,
  MarketingDmaData,
} from "@/types/marketingDma.types";

import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { formFields } from "@/constants/marketingDma.constants";

import {
  AlertColor,
  Box,
  Button,
  InputLabel,
  TextField,
  Typography,
} from "@mui/material";
import style from "./AddNewMarketingDma.module.scss";

import {
  GetMarketingDmaById,
  SaveMarketingDma,
  UpdateMarketingDma,
} from "../../../../service/marketingdma.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { marketingDmaValidation } from "@/utils/formValidation";
import { checkAllRequiredFieldsForMarketingDmaForm } from "@/utils/helper";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddNewMarketingDma = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  getMarketingDmaData: () => void;
  editMarketingDmaId?: Number;
  isMarketingDmaEditMode?: boolean;
}) => {
  const { showSnackBar } = useSnackBar();
  const { isMarketingDmaEditMode, editMarketingDmaId, getMarketingDmaData } =
    props;
  const [addButtonDisabled, setAddButtonDisabled] =
    React.useState<boolean>(false);
  const [formValues, setFormValues] = React.useState<AddNewMarketingDmaFormDTO>(
    {
      description: {
        value: "",
        error: "",
      },
      code: {
        value: "",
        error: "",
      },
    }
  );

  const handleClose = () => props.setModalOpen(false);

  const handleTextFieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    keyName: string
  ) => {
    const error = marketingDmaValidation[
      keyName as keyof typeof marketingDmaValidation
    ](e.target.value);
    setFormValues({
      ...formValues,
      [keyName]: {
        error,
        value: e.target.value,
      },
    });
  };

  const addNewMarketingDma = async (data: MarketingDmaData) => {
    SaveMarketingDma(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setAddButtonDisabled(false);
        props.setModalOpen(false);
        getMarketingDmaData();
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setAddButtonDisabled(false);
      });
  };

  const getMarketingDmaDetailsById = async () => {
    GetMarketingDmaById(props.editMarketingDmaId as number)
      .then((res) => {
        const data = res?.data?.Result;
        setFormValues({
          ...formValues,
          description: {
            ...formValues.description,
            value: data?.Description,
          },
          code: {
            ...formValues.code,
            value: data?.Code,
          },
        });
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const updateMarketingDma = async (data: MarketingDmaData) => {
    UpdateMarketingDma(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getMarketingDmaData();
        setAddButtonDisabled(false);
        props.setModalOpen(false);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setAddButtonDisabled(false);
      });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const noError = checkAllRequiredFieldsForMarketingDmaForm(
      formValues,
      setFormValues
    );
    if (!noError) return;

    setAddButtonDisabled(true);
    const newMarketingDma = {
      Code: formValues.code.value,
      Description: formValues.description.value,
    };

    if (props.isMarketingDmaEditMode && props.editMarketingDmaId) {
      let newData = {
        ...newMarketingDma,
        Id: props.editMarketingDmaId,
      };
      updateMarketingDma(newData);
    } else {
      addNewMarketingDma(newMarketingDma);
    }
  };

  React.useEffect(() => {
    if (isMarketingDmaEditMode && editMarketingDmaId) {
      getMarketingDmaDetailsById();
    }
  }, [isMarketingDmaEditMode, editMarketingDmaId]);

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          {isMarketingDmaEditMode ? "Edit Marketing DMA" : "Add Marketing DMA"}
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-new-marketing-dma-modal-close-button"
          onClick={handleClose}
          aria-label="close"
        >
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        data-testid="add-new-marketing-dma-form"
      >
        <Box className={style.formGroup}>
          <div className={style.formRowContainer}>
            {formFields.map((field, index) => (
              <div key={index} className={style.formFieldContainer}>
                <InputLabel className={style.inputLabel} htmlFor={field.id}>
                  {field.label}
                </InputLabel>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  disabled={isMarketingDmaEditMode && field.id === "code"}
                  id={field.id}
                  placeholder={field.placeholder}
                  name={field.name}
                  type={field.type}
                  className={style.textInput}
                  value={
                    formValues[field.name as keyof AddNewMarketingDmaFormDTO]
                      .value
                  }
                  onChange={(e) => handleTextFieldChange(e, field.name)}
                  data-testid={`add-new-marketing-dma-${field.name}`}
                  error={Boolean(
                    formValues[field.id as keyof typeof formValues].error
                  )}
                  helperText={
                    formValues[field.id as keyof typeof formValues].error
                  }
                />
              </div>
            ))}
          </div>
        </Box>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.addButton}`}
          data-testid="add-new-marketing-dma-submit-button"
          disabled={addButtonDisabled}
        >
          {isMarketingDmaEditMode ? "Save" : "Add"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddNewMarketingDma;
