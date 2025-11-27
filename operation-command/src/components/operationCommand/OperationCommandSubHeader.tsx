import React, { FunctionComponent, useEffect, useState } from "react";
import {
  AlertColor,
  Badge,
  Box,
  Button,
  MenuItem,
  Select,
  styled,
} from "@mui/material";
import style from "./OperationCommand.module.scss";
import { useRouter } from "next/router";
import {
  AppEvents,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/context/SnackbarContext";
import {
  Employee,
  OperationCommandSubHeaderProp,
} from "@/types/operationCommand.types";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/OperationComandCenter-permission.constants";
import { GetAllEmployeeList } from "@/service/getDataForOperationCommandCenter";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const CustomBadgeContent = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    backgroundColor: "var(--primary-border)",
    color: "var(--secondary-color)",
  },
}));

function OperationCommandSubHeader({
  isCDCChange,
  jobDataCount,
  setIncomingProximityModalOpen,
  isShowRXIBtn,
  handleFormClear,
  netSales,
  createdByEmployee,
  setCreatedByEmployee,
  resetDisable,
  handleOCCReset,
  isNetSales,
  setIsNetSales,
  canViewNetSales,
}: OperationCommandSubHeaderProp) {
  const router = useRouter();
  const { showSnackBar } = useSnackBar();
  const [employeeList, setEmployeeList] = useState<Employee[]>([]);
  const [isShowProximity] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OPERATION_COMMAND_CENTER.PROXIMITY_MODAL,
    })
  ) as boolean[];

  const getSelectedStoreEmployee = () => {
    const storeDetails = localStorage.getItem("selectedStore");
    const storeData = storeDetails ? JSON.parse(storeDetails) : {};
    if (storeData && storeData?.StoreNumber) {
      GetAllEmployeeList(storeData.StoreNumber)
        .then((resp) => {
          const data = resp.data?.Result;
          if (data?.Results) {
            setEmployeeList(data?.Results);
          }
        })
        .catch((err) => {
          showSnackBar(
            err.response.data.Error.Message
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  useEffect(() => {
    if (!isCDCChange) {
      getSelectedStoreEmployee();
    }
    window.addEventListener(AppEvents.STORE_CHANGE, getSelectedStoreEmployee);

    return () => {
      window.removeEventListener(
        AppEvents.STORE_CHANGE,
        getSelectedStoreEmployee
      );
    };
  }, [isCDCChange]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "flex-start",
        marginBottom: "5px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          width: "100%",
        }}
      >
        <Box mr={1}>
          <Button
            className={style.operationCommandActionBtn}
            onClick={() =>
              router.push("/operations/operation-command-center/packingslip")
            }
          >
            Packing Slip
          </Button>
        </Box>
        {isShowRXIBtn ? (
          <Box mr={1}>
            <Button
              className={style.operationCommandActionBtn}
              onClick={() =>
                router.push("/operations/operation-command-center/rxi-log")
              }
            >
              RXI Logs
            </Button>
          </Box>
        ) : null}
        {!isCDCChange && isShowProximity ? (
          <Box mr={1}>
            <CustomBadgeContent
              badgeContent={jobDataCount > 10 ? "+9" : jobDataCount}
            >
              <Box>
                <Button
                  className={style.operationCommandJobsActionBtn}
                  onClick={() => {
                    if (!Boolean(Number(localStorage.getItem("isCDCUser")))) {
                      setIncomingProximityModalOpen(true);
                    } else {
                      showSnackBar(
                        "Not allowed for CDC user",
                        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
                      );
                    }
                  }}
                >
                  Incoming Proximity Jobs
                </Button>
              </Box>
            </CustomBadgeContent>
          </Box>
        ) : null}
        <Box mr={1}>
          <Button
            className={`${style.reloadButton} reloadButton`}
            disabled={resetDisable}
            data-testid="reload-button"
            onClick={() => {
              handleOCCReset();
            }}
          >
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="#7B7E7B"
              name="refresh_button"
            />
          </Button>
        </Box>

        <Box
          mr={1}
          ml={"auto"}
          component={"div"}
          className={style.netSalesContainerWrapper}
        >
          {!isCDCChange && (
            <Box
              sx={{ width: canViewNetSales ? "40%" : "100%" }}
              mr={1}
              pb={1.5}
            >
              <Box component="p" className={style.filterHeader}>
                Employee
              </Box>
              <Select
                aria-label="Employee"
                value={createdByEmployee || ""}
                onChange={(e) => {
                  setCreatedByEmployee(e.target.value as number);
                }}
                className={style.operationCommandEmplyeeSelect}
                displayEmpty
              >
                <MenuItem value="" disabled>
                  <p className="dropDownPlaceHolderTxt">Select Employee</p>
                </MenuItem>
                {employeeList.map((searchTerm, index) => {
                  return (
                    <MenuItem key={searchTerm.Id} value={searchTerm.Id}>
                      <p className="dropDownOptText">
                        {searchTerm.FirstName} {searchTerm.LastName}
                      </p>
                    </MenuItem>
                  );
                })}
              </Select>
            </Box>
          )}
          {canViewNetSales && (
            <Box
              className={`${style.netSalesContainer} ${
                !isNetSales ? style.buttonStyle : ""
              }`}
            >
              {!isNetSales && (
                <button
                  className={style.showNetsales}
                  onClick={() => {
                    setIsNetSales(!isNetSales);
                  }}
                >
                  Show Net Sales
                </button>
              )}
              {isNetSales && (
                <>
                  <p className={style.title}>Net Sales</p>
                  <Box className={style.netSales}>${netSales || 0}</Box>
                </>
              )}
            </Box>
          )}
          <Box component={"div"} sx={{ paddingTop: "16px" }}>
            <Button
              className={style.operationCommandClearBtn}
              onClick={() => {
                handleFormClear();
              }}
            >
              Clear
            </Button>
          </Box>
        </Box>
      </div>
    </div>
  );
}

export default OperationCommandSubHeader;
