import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import {
  AlertColor,
  Box,
  Button,
  Grid,
  InputLabel,
  TextField,
  Typography,
} from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import style from "../brand/AddBrandModal.module.scss";
import { formFields } from "@/constants/brand.constants";
import { AddBrandModalProps, BrandFormProps } from "@/types/common.types";
import {
  checkAllRequiredFieldsForBrandForm,
  generatePayloadForBrand,
  getErrorMessage,
  updateBrandData,
} from "@/utils/helper";
import { AddBrand, GetBrandById, UpdateBrand } from "@/service/brand.service";
import useDisplaySnackbar from "@/hooks/useDisplaySnackbar";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { brandValidation } from "@/utils/formValidation";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

function AddBrandModal(props: AddBrandModalProps) {
  const [brandForm, setBrandForm] = React.useState<BrandFormProps>({
    description: {
      value: "",
      error: "",
    },
    code: {
      value: "",
      error: "",
    },
    logoPath: {
      value: "",
      error: "",
    },
    smallLogoPath: {
      value: "",
      error: "",
    },
    email: {
      value: "",
      error: "",
    },
    websiteUrl: {
      value: "",
      error: "",
    },
    facebookUrl: {
      value: "",
      error: "",
    },
    instagramUrl: {
      value: "",
      error: "",
    },
    youtubeUrl: {
      value: "",
      error: "",
    },
    receiptHeaderUrl: {
      value: "",
      error: "",
    },
    receiptFooterUrl: {
      value: "",
      error: "",
    },
    emailUsername: {
      value: "",
      error: "",
    },
  });

  const { displaySnackbar } = useDisplaySnackbar();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    keyName: string
  ) => {
    const error = brandValidation[keyName as keyof typeof brandValidation](
      e.target.value
    );
    setBrandForm({
      ...brandForm,
      [keyName]: {
        error,
        value: e.target.value,
      },
    });
  };

  const handleSave = () => {
    const noError = checkAllRequiredFieldsForBrandForm(brandForm, setBrandForm);
    if (!noError) return;
    const payload = generatePayloadForBrand(brandForm);
    AddBrand(payload)
      .then((res) => {
        props.handleClose();
        displaySnackbar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        props.fetchData && props.fetchData();
      })
      .catch((err) => {
        const message = getErrorMessage(err);
        displaySnackbar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const handleUpdate = () => {
    const noError = checkAllRequiredFieldsForBrandForm(brandForm, setBrandForm);
    if (!noError) return;
    const payload = generatePayloadForBrand(brandForm);
    UpdateBrand(payload, props.Id)
      .then((res) => {
        props.handleClose();
        displaySnackbar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        props.fetchData && props.fetchData();
      })
      .catch((err: any) => {
        const message = getErrorMessage(err);
        displaySnackbar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const reloadData = () => {
    if (props.Id <= 0) return;
    GetBrandById(props.Id)
      .then((res) => {
        updateBrandData(res.data.Result, setBrandForm);
      })
      .catch((err) => {
        const message = getErrorMessage(err);
        displaySnackbar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    reloadData();
  }, []);

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        {props.Id ? (
          <Typography
            className={style.modalHeading}
            variant="h6"
            component="h2"
          >
            Update Brand
          </Typography>
        ) : (
          <Typography
            className={style.modalHeading}
            variant="h6"
            component="h2"
          >
            Add New Brand
          </Typography>
        )}
        <Box data-testid="divider" sx={{ my: 2 }}>
          <div className={style.line}></div>
        </Box>
        <Button
          className={style.crossBtn}
          data-testid="add-new-rule-modal-close-button"
          onClick={props.handleClose}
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
        noValidate
        className={`${style.formFields} ${style.modalInner}`}
        data-testid="form"
      >
        <Box className={style.formGroup}>
          <Grid container>
            {formFields.map((field) => (
              <Grid key={field.id} item xs={12}>
                <InputLabel
                  className={style.inputLabelBrand}
                  htmlFor={field.id}
                >
                  {field.label}
                </InputLabel>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id={field.id}
                  placeholder={field.placeholder}
                  name={field.name}
                  type={field.type}
                  className={style.textInput}
                  value={brandForm[field.name as keyof BrandFormProps].value}
                  disabled={false}
                  size="small"
                  inputProps={{
                    "data-testid": `input-${field.id}`,
                  }}
                  onChange={(e) => {
                    handleChange(e, field.name);
                  }}
                  error={Boolean(
                    brandForm[field.id as keyof typeof brandForm].error
                  )}
                  helperText={
                    brandForm[field.id as keyof typeof brandForm].error
                  }
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
      <Box className={style.buttonWrapper}>
        {props.Id ? (
          <Button
            onClick={handleUpdate}
            className={`rightAlignedActionBtn ${style.addButton}`}
            data-testid="update-btn"
          >
            UPDATE
          </Button>
        ) : (
          <Button
            onClick={handleSave}
            className={`rightAlignedActionBtn ${style.addButton}`}
            data-testid="save-btn"
          >
            SAVE
          </Button>
        )}
      </Box>
    </Box>
  );
}

export default AddBrandModal;
