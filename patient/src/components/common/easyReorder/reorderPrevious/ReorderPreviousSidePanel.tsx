import { Fragment, FunctionComponent, useEffect, useState } from "react";
import ReorderShippingPayment from "./reorderShippingPayment";
import ReorderCheckout from "./reorderCheckout";
import { AlertColor, Drawer } from "@mui/material";
import style from "./reorderPreviousSidePanel.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  ReorderPreviousDTO,
  reorderProductsDTO,
  reorderSubmitPayloadDTO,
  selectedReorderProductsDTO,
} from "@/types/easyReorder.types";
import { get } from "http";
import {
  getAutoShipFrequencies,
  getEasyReorderOrderGroupDetails,
  getPaymentToken,
} from "@/service/easyReorder.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import { mapOrdersToSelectedProducts } from "@/utils/easyreorder.utils";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const ReorderPreviousSidePanel = (props: ReorderPreviousDTO) => {
  const { openSidePanel, setOpenSidePanel, orderGroupId, patientId, storeId, refreshOrderHistory } =
    props;
  const [showPayment, setShowPayment] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<
    selectedReorderProductsDTO[]
  >([]);
  const [clientToken, setClientToken] = useState<string | null>(null);
  const { showSnackBar } = useSnackBar();
  const [savingsPercentage, setSavingspercentage] = useState(0);

  const getFrequencies = (masterProductIdCsv: string, id: string) => {
    getAutoShipFrequencies(masterProductIdCsv)
      .then((response) => {
        const savingsPercentage =
          response?.data?.Result[0]?.EasyReOrder?.CurrentDiscountPercentage;
        setSavingspercentage(savingsPercentage);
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

  useEffect(() => {
    if (openSidePanel) {
      getEasyReorderOrderGroupDetails(orderGroupId).then((res) => {
        if (res && res.data) {
          const orders = res?.data?.Result?.Orders || [];
          if (!orders.length) return;
          const products: selectedReorderProductsDTO[] =
            mapOrdersToSelectedProducts(orders);
          setSelectedProducts(products);
          const masterProductIdCsv =
            orders[0].OrderLineItems[0].MasterProductId.toString();
          getFrequencies(masterProductIdCsv, res.data.orderGroupId);
        }
      });
    }
  }, [openSidePanel]);

  const getToken = () => {
    getPaymentToken(USER_TYPE.PATIENT)
      .then((res) => {
        setClientToken(res.data.Result);
        setShowPayment(true);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  return (
    <div>
      <Fragment>
        <Drawer
          open={openSidePanel}
          anchor="right"
          sx={{ "z-index": 2001 }}
          className={style.autoShipDrawer}
        >
          <div className={style.reorderPreviousWrapper}>
            <div className={style.header}>
              <p className={style.headingText}>
                Reorder and save{" "}
                {savingsPercentage ? `additional ${savingsPercentage}%` : ""}
              </p>

              <div
                onClick={() => {
                  setOpenSidePanel(false);
                }}
                className={style.closeIcon}
              >
                <IconSVG
                  width="20"
                  height="16"
                  viewBox="0 0 20 16"
                  name="white_close_icon"
                  fill="#FFFFFF"
                />
              </div>
            </div>
            <div className={style.body}>
              {showPayment ? (
                <ReorderShippingPayment
                  clientToken={clientToken || ""}
                  setShowPayment={setShowPayment}
                  patientId={patientId}
                  storeId={storeId}
                  selectedOrders={selectedProducts.filter((item) => item.isSelected)}
                  setOpenSidePanel={setOpenSidePanel}
                  refreshOrderHistory={refreshOrderHistory}
                />
              ) : (
                <ReorderCheckout
                  savingsPercentage={savingsPercentage}
                  setSelectedProducts={setSelectedProducts}
                  productList={selectedProducts}
                  getToken={getToken}
                />
              )}
            </div>
          </div>
        </Drawer>
      </Fragment>
    </div>
  );
};
export default ReorderPreviousSidePanel;
