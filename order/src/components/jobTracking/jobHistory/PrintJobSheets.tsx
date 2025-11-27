import MultiSelect from "@/components/multiselect/MultiSelect";
import { UpdateStatusConstants } from "@/constants/jobTracking.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { getAllJobSheets } from "@/service/jobTracking.service";
import { SelectOption } from "@/types/jobTracking.types";
import {
	AlertColor,
	Box,
	Button,
	Grid,
	InputLabel,
	TextField
} from "@mui/material";
import {
	isEnter,
	orderNumberRegex,
	SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import dynamic from "next/dynamic";
import { Dispatch, SetStateAction, useState } from "react";
import style from "./PrintJobSheet.module.scss";
const AllJobSheet = dynamic(() => import("patient/AllJobSheet"), {
  ssr: false,
}) as React.FunctionComponent<any>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;
const IconSVG = dynamic(() => import("host/IconSVG"), {
	ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PrintJobSheets = ({
	setModalClose
} : {
	setModalClose: Dispatch<SetStateAction<boolean>>
}) => {
  const [formValues, setFormValues] = useState<any>({
    orderNumbers: {
      value: "",
      error: false,
      errorMessage: "",
    },
  });
  const [orderNumberSelectData, setOrderNumberSelectData] = useState<any>([]);
  const [orderNumberSelectOptions, setOrderNumberSelectOptions] = useState([]);
  const [jobSheetData, setJobSheetData] = useState<any>([]);
  const [previewJobSheet, setPreviewJobSheet] = useState<boolean>(false);
  const { showSnackBar } = useSnackBar();
  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (orderNumberSelectData.length === 50) {
      showSnackBar(
        "You can only add up to 50 order numbers.",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }
    let { name, value } = e.target;

    if (name === "orderNumber" && isEnter.test(value)) {
      value = value.trim();
      let _item: SelectOption[] = [];
      let inValidNumber: string[] = [];

      const _value = [
        ...value.split("\n"),
        ...orderNumberSelectData.map((item: SelectOption) => item.Code),
      ];

      const uniqueArray = _value.filter(
        (item, pos) => _value.indexOf(item) === pos
      );
      uniqueArray.forEach((item: string) => {
        if (item.length !== 0 && item.length <= 15) {
          if (item.length > 6) {
            _item.push({ Id: 1, Code: item, Description: item });
          }
        } else {
          if (item !== "") inValidNumber.push(item);
        }
      });

      if (inValidNumber.length !== 0) {
        showSnackBar(
          UpdateStatusConstants.ERROR.INVALID_NUMBER + inValidNumber.join(", "),
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      }

      const _resItem: SelectOption[] = [..._item];

      setOrderNumberSelectData([..._resItem]);

      // ✅ Clear the text field after Enter
      setFormValues({
        orderNumbers: {
          value: "", // this clears the input field
          error: false,
          errorMessage: UpdateStatusConstants.ERROR.ORDER_NUMBER,
        },
      });
    } else if (name === "orderNumber" && !orderNumberRegex.test(value)) {
      setFormValues({
        ...formValues,
        orderNumbers: {
          value,
          error: true,
          errorMessage: "Please enter order number",
        },
      });
    } else if (name === "orderNumber") {
      setFormValues({
        ...formValues,
        orderNumbers: {
          ...formValues.orderNumbers,
          value,
          error: false,
        },
      });
    }
  };
  const handleSubmit = () => {
    if (orderNumberSelectData.length === 0) {
      showSnackBar(
        "Please enter at least one order number to print job sheets.",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }
    const payload = {
      OrderNumberCsv: orderNumberSelectData
        .map((item: SelectOption) => item.Code)
        .join(","),
    };
    getAllJobSheets(payload)
      .then((res) => {
        const jobSheets = res.data.Result;
        if (jobSheets.length === 0) {
          showSnackBar(
            "No job sheets found for the selected order numbers.",
            SNACKBAR_COLOR_TYPE.WARNING as AlertColor
          );
          setJobSheetData([]);
          setPreviewJobSheet(false);
        } else {
          setJobSheetData(jobSheets);
          setPreviewJobSheet(true);
        }
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : "An error occurred while fetching job sheets.",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleMultiSelectChange = (newValue: SelectOption[]) => {
    setOrderNumberSelectData(newValue);
  };
  return (
    <>
      <Box className={style.printJobSheetWrapper}>
        <Box>
          <div className={style.headingwrapper}>
            <h1 className={style.headingText}>Print All Job Sheets</h1>
            <div className={style.closeIconWrapper} onClick={()=> setModalClose(false)}>
              <IconSVG
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="#4d4d4d"
                name="modal_cross"
              />
            </div>
          </div>
          <Box>
            <Box className={style.formGroup}>
              <Grid container spacing={0}>
                <Grid item xs={6} lg={6}>
                  <div className={style.formFieldContainer}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="orderNumber"
                    >
                      Enter/Scan Order Number
                    </InputLabel>
                    <TextField
                      margin="normal"
                      required
                      fullWidth
                      id="orderNumber"
                      placeholder="Enter/Scan Order Number"
                      name="orderNumber"
                      type="text"
                      className={style.textInput}
                      value={formValues?.orderNumbers?.value || ""}
                      onChange={handleChange}
                      data-testid="scan-order"
                      error={formValues?.orderNumbers?.error}
                      helperText={
                        formValues.orderNumbers?.error &&
                        formValues.orderNumbers?.errorMessage
                      }
                      multiline
                      maxRows={2}
                    />
                  </div>
                </Grid>
                <Grid item xs={6} lg={6} className={style.marginGrid}>
                  <div className={style.formFieldContainer}>
                    <Box>
                      <MultiSelect
                        label={
                          <InputLabel
                            className={style.inputRoleLabel}
                            htmlFor="OrderNumberLabel"
                          >
                            Order Numbers Selected
                          </InputLabel>
                        }
                        changeHandler={handleMultiSelectChange}
                        list={orderNumberSelectOptions}
                        keyName={"orderNumbers"}
                        value={orderNumberSelectData}
                        placeHolderText={
                          UpdateStatusConstants.PLACEHOLDER.ORDER_NUMBER
                        }
                        open={false}
                        isTextValueDisabled={true}
                      />
                    </Box>
                  </div>
                </Grid>
                <Grid item xs={6} lg={6}>
                  <div className={style.formFieldContainer}>
                    <Box className={style.itemScanned}>
                      Item Scanned:{" "}
                      {orderNumberSelectData?.length !== 0
                        ? orderNumberSelectData?.length
                        : 0}
                    </Box>
                  </div>
                </Grid>
              </Grid>
            </Box>
            <Button
              fullWidth
              variant="contained"
              className={`rightAlignedActionBtn ${style.addBtn}`}
              onClick={(e) => handleSubmit()}
            >
              Print Job Sheets
            </Button>
          </Box>
        </Box>
        {previewJobSheet && jobSheetData && (
          <PrimaryModal
            modalOpen={previewJobSheet}
            setModalOpen={setPreviewJobSheet}
            modalInner={
              <AllJobSheet
                data={jobSheetData}
                setModalOpenClose={setPreviewJobSheet}
              />
            }
            cstmStyle="allJobSheetModal"
          />
        )}
      </Box>
    </>
  );
};

export default PrintJobSheets;
