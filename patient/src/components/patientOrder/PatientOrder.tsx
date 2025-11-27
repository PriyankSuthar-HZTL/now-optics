import React, { FunctionComponent, useEffect } from "react";
import commonStyle from "../../styles/Patient.module.scss";
import style from "./PatientOrder.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import ProductOrder from "./productOrder/ProductOrder";
import OrderGroup from "./orderGroup/OrderGroup";
import { useRouter } from "next/router";
import { PatientDataTabPanelDTO } from "@/types/Patient.types";
import { AdvancedSearchFormPayloadType } from "@root/host/src/types/AdvancedSearchForm.types";
import { useAppSelector } from "@root/host/src/store/useStore";
import ReorderAndSave from "../common/easyReorder/SubscriptionTable";
import { isEnableForTenant } from "@root/host/src/utils/tenant.utils";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

function PatientOrder(props: {
  patientId: string;
  canGetProductOrder: boolean;
  canGetOrderGroup: boolean;
  patientData: PatientDataTabPanelDTO;
}) {
  const router = useRouter();
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [tabValue, setTabValue] = React.useState<string>(
    props.canGetProductOrder
      ? "Product Orders"
      : props.canGetOrderGroup
      ? "Order Group"
      : ""
  );
  const [flag, setFlag] = React.useState<boolean>(false);
  const ENABLE_REORDER = process.env.NEXT_PUBLIC_EASY_REORDER_ENABLE;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTabValue((event.target as HTMLInputElement).value);
  };

  const handleCreateNewOrderClick = () => {
    const patientDetails: AdvancedSearchFormPayloadType = {
      Id: props.patientData.id,
      FirstName: props.patientData?.FirstName,
      LastName: props.patientData?.LastName,
      Dob: props.patientData?.Dob,
      Email: props.patientData?.Email,
      PhoneNumber: {
        isdcode: props.patientData?.IsdCode,
        phonenumber: props.patientData?.PhoneNumber,
      },
    };

    localStorage.setItem(
      "CurrentSelectedPatient",
      JSON.stringify(patientDetails)
    );
    localStorage.setItem("isContinueShopping", "true");
    router.push("/catalog/eyeglasses/");
  };

  useEffect(() => {
    localStorage.removeItem("viewProductData");
  }, []);

  const handleReload = (func: any) => {
    func();
  };

  return (
    <div
      className={`cardSection ${commonStyle.patientPageContainer} ${style.patientContainer}`}
    >
      <div className={style.pageHeadingSection}>
        <div className={style.pageHeadingSection}>
          <h2 className="iris_table_heading">Orders</h2>
          <div
            onClick={() => setFlag((prev) => !prev)}
            className={style.headingIcon}
            data-testid="reload-icon"
          >
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="#7B7E7B"
              name="refresh_button"
            />
          </div>
        </div>
        {/* Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
        {isEnableForTenant() && !isCDC && (
          <button
            className={style.addNewOrderBtn}
            onClick={handleCreateNewOrderClick}
            data-testid="create-new-order-btn"
          >
            CREATE NEW ORDER
          </button>
        )}
      </div>
      <div>
        <FormControl>
          <RadioGroup
            aria-labelledby="demo-controlled-radio-buttons-group"
            name="controlled-radio-buttons-group"
            value={tabValue}
            onChange={handleChange}
            className={style.tabContainer}
          >
            {props.canGetProductOrder && (
              <FormControlLabel
                value="Product Orders"
                control={<Radio />}
                label="Product Orders"
                className={style.radioStyle}
              />
            )}

            {props.canGetOrderGroup && (
              <FormControlLabel
                value="Order Group"
                control={<Radio />}
                label="Order Group"
                className={style.radioStyle}
              />
            )}

            {ENABLE_REORDER === "true" && (
              <FormControlLabel
                value="Reorder and Save"
                control={<Radio />}
                label="Reorder & Save"
                className={style.radioStyle}
              />
            )}
          </RadioGroup>
        </FormControl>
      </div>
      <div data-testid="render-tab">
        {tabValue === "Product Orders" ? (
          <div data-testid="product-order-container">
            <ProductOrder
              patientId={props.patientId}
              refreshControl={flag}
              handleRefresh={handleReload}
            />
          </div>
        ) : tabValue === "Order Group" ? (
          <div data-testid="order-group-container">
            <OrderGroup
              patientId={props.patientId}
              refreshControl={flag}
              handleRefresh={handleReload}
            />
          </div>
        ) : (
          <div data-testid="reorder-and-save-container">
            <ReorderAndSave
              patientId={props.patientId}
              refreshControl={flag}
              handleRefresh={handleReload}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default PatientOrder;
