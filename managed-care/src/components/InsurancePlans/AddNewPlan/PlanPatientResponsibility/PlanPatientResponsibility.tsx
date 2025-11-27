import {
  AlertColor,
  Button,
  Grid,
  InputLabel,
  Typography,
} from "@mui/material";
import style from "./PlanPatientResponsibilty.module.scss";
import PlanPatientRespFields from "./PlanPatientRespFields";
import { AddNewPlansFormDTO } from "@/types/insurancePlans.types";
import { useEffect, useState } from "react";
import { SelectOption } from "@/types/common.types";
import { GetProductTypeDropdown } from "@/service/insurancePlans.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { getAllMasterLookupByType } from "@root/host/src/service/common.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PlanPatientResponsibility = (props: {
  formValues: AddNewPlansFormDTO;
  setFormValues: React.Dispatch<React.SetStateAction<AddNewPlansFormDTO>>;
  initialMasterProductData: SelectOption[];
  planPatientRespError: {
    error: boolean;
    errorMessage: string;
  }[];
  setPlanPatientRespError: React.Dispatch<
    React.SetStateAction<
      {
        error: boolean;
        errorMessage: string;
      }[]
    >
  >;
}) => {
  const {
    formValues,
    setFormValues,
    initialMasterProductData,
    planPatientRespError,
    setPlanPatientRespError,
  } = props;
  const { showSnackBar } = useSnackBar();

  const [productTypeSelectOptions, setProductTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [productGroupSelectOptions, setProductGroupSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [discountTypeSelectOptions, setdiscountTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [planPatientRespTempId, setPlanPatientRespTempId] = useState(0);

  useEffect(() => {
    getDiscountTypeSelectOptions();
    getProductTypeSelectOptions();
    getProductGroupSelectOptions();
  }, []);

  const getProductTypeSelectOptions = async () => {
    GetProductTypeDropdown()
      .then((res) => {
        const data = res?.data?.Result;
        setProductTypeSelectOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getProductGroupSelectOptions = async () => {
    getAllMasterLookupByType("ProductGroup")
      .then((res) => {
        const data = res?.data?.Result;
        setProductGroupSelectOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getDiscountTypeSelectOptions = async () => {
    getAllMasterLookupByType("DiscountType")
      .then((res) => {
        const data = res?.data?.Result;
        setdiscountTypeSelectOptions(
          data.filter(
            (item: SelectOption) => item.Code !== "PercentOfOriginalMaxRetail"
          )
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleSelectChange = (e: any, id: number, isNew: boolean) => {
    const { name, value } = e.target;
    const newFormValues = { ...formValues };

    if (name !== "discountTypeId" || name !== "discountValue") {
      setPlanPatientRespError((prevState) => {
        return prevState.map((item, i) => {
          if (i === id) {
            return {
              error: false,
              errorMessage: "",
            };
          }
          return item;
        });
      });
    }
    newFormValues.planPatientResponsibility =
      newFormValues.planPatientResponsibility.map((pprItem, i) => {
        if (pprItem.id.value === id && isNew === pprItem.isNew.value) {
          if (name === "discountTypeId") {
            return {
              ...pprItem,
              [name]: {
                ...pprItem[
                  name as keyof AddNewPlansFormDTO["planPatientResponsibility"][0]
                ],
                value,
                error: false,
                errorMessage: "",
              },
            };
          }
          if (name === "discountValue") {
            return {
              ...pprItem,
              [name]: {
                ...pprItem[
                  name as keyof AddNewPlansFormDTO["planPatientResponsibility"][0]
                ],
                value: Number(value),
                error: false,
                errorMessage: "",
              },
            };
          } else {
            return {
              ...pprItem,
              [name]: {
                ...pprItem[
                  name as keyof AddNewPlansFormDTO["planPatientResponsibility"][0]
                ],
                value,
                error: false,
                errorMessage: "",
              },
              ["discountValue"]: {
                ...pprItem.discountValue,
                error: false,
                errorMessage: "",
              },
              ["discountTypeId"]: {
                ...pprItem.discountTypeId,
                error: false,
                errorMessage: "",
              },
            };
          }
        }
        return pprItem;
      });

    setFormValues(newFormValues);
  };

  const handleAutocompleteSelectChange = (
    fieldName: keyof (typeof formValues)["planPatientResponsibility"][0],
    value: number,
    id: number,
    isNew: boolean
  ) => {
    const newFormValues = { ...formValues };
    setPlanPatientRespError((prevState) => {
      return prevState.map((item, i) => {
        if (i === id) {
          return {
            error: false,
            errorMessage: "",
          };
        }
        return item;
      });
    });
    newFormValues.planPatientResponsibility =
      newFormValues.planPatientResponsibility.map((pprItem, i) => {
        if (pprItem.id.value === id && isNew === pprItem.isNew.value) {
          return {
            ...pprItem,
            [fieldName]: {
              ...pprItem[
                fieldName as keyof AddNewPlansFormDTO["planPatientResponsibility"][0]
              ],
              value,
              error: false,
              errorMessage: "",
            },
          };
        }
        return pprItem;
      });

    setFormValues(newFormValues);
  };

  const handleAddPlanPatientRespItem = () => {
    const newPlanPatientRespItem = {
      id: {
        value: planPatientRespTempId + 1,
      },
      isNew: {
        value: true,
      },
      discountTypeId: {
        value: null,
        error: false,
        errorMessage: "",
      },
      discountValue: {
        value: null,
        error: false,
        errorMessage: "",
      },
      productTypeId: {
        value: null,
        error: false,
        errorMessage: "",
      },
      productGroupId: {
        value: null,
        error: false,
        errorMessage: "",
      },
      masterProductId: {
        value: null,
        error: false,
        errorMessage: "",
      },
    };

    setFormValues({
      ...formValues,
      planPatientResponsibility: [
        ...formValues.planPatientResponsibility,
        newPlanPatientRespItem,
      ],
    });
    setPlanPatientRespTempId(planPatientRespTempId + 1);
  };

  const handleRemovePlanPatientRespItem = (id: number, isNew: boolean) => {
    const newFormValues = { ...formValues };

    newFormValues.planPatientResponsibility =
      newFormValues.planPatientResponsibility.filter(
        (pprItem, i) =>
          !(pprItem.id.value === id && pprItem.isNew.value === isNew)
      );

    setFormValues(newFormValues);
  };

  return (
    <div className={style.formFieldColBoxContainer}>
      <Typography
        className={style.boxContainerHeading}
        variant="h6"
        component="h3"
      >
        Plan Patient Responsibility
      </Typography>
      <Grid container spacing={0.5} style={{ width: "95%" }}>
        <Grid item xs className={style.labelGridItem}>
          <InputLabel className={style.inputLabel} htmlFor="company">
            Product Type
          </InputLabel>
        </Grid>
        <Grid item xs className={style.labelGridItem}>
          <InputLabel className={style.inputLabel} htmlFor="company">
            Master Product
          </InputLabel>
        </Grid>
        <Grid item xs className={style.labelGridItem}>
          <InputLabel className={style.inputLabel} htmlFor="company">
            Product Group
          </InputLabel>
        </Grid>
        <Grid item xs className={style.labelGridItem}>
          <InputLabel className={style.inputLabel} htmlFor="company">
            Discount Type*
          </InputLabel>
        </Grid>
        <Grid item xs className={style.labelGridItem}>
          <InputLabel className={style.inputLabel} htmlFor="company">
            Discount Value*
          </InputLabel>
        </Grid>
      </Grid>
      <div>
        {formValues.planPatientResponsibility?.map((pprItem, i) => {
          return (
            <PlanPatientRespFields
              key={i}
              pprItem={pprItem}
              formValues={formValues}
              setFormValues={setFormValues}
              productTypeSelectOptions={productTypeSelectOptions}
              productGroupSelectOptions={productGroupSelectOptions}
              discountTypeSelectOptions={discountTypeSelectOptions}
              handleSelectChange={handleSelectChange}
              handleAddPlanPatientRespItem={handleAddPlanPatientRespItem}
              handleRemovePlanPatientRespItem={handleRemovePlanPatientRespItem}
              handleAutocompleteSelectChange={handleAutocompleteSelectChange}
              initialMasterProductData={initialMasterProductData}
              planPatientRespError={planPatientRespError}
            />
          );
        })}
        {formValues.planPatientResponsibility.length > 1 && (
          <div
            className={style.addPlanRespButton}
            aria-label="Add button"
            data-testid="add-benefit-sheet-details-button"
          >
            <Button
              onClick={handleAddPlanPatientRespItem}
              style={{ padding: 0, marginRight: "-8px" }}
            >
              <IconSVG
                width="24"
                height="24"
                viewBox="0 -960 960 960"
                fill="#7B7E7B"
                name="rounded_plus_icon"
                className={style.addIcon}
              />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlanPatientResponsibility;
