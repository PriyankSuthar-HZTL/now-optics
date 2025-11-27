import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import BasicTable from "../common/table/BasicTable";
import { demograpicMocks } from "@/mocks/demograpic.mocks";
import { IconDTO } from "../../../../host/src/types/IconSVG.types";
import { ConfirmationModalProps } from "../../../../host/src/types/confirmationModal.types";
import styles from "../orderCommunication/OrderCommunication.module.scss";
import { GetDemographicData } from "@/service/patientCommunication.service";
import { Order } from "@/types/patientCommunication.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import DemographicModal from "./DemographicModal";
import useDeleteModal from "@/hooks/useDeleteModal";
import BasicCheckbox from "../checkbox/BasicCheckbox";
import useSwitchControl from "@/hooks/useSwitchControl";
import { errorMessage } from "@/constants/messages.constants";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { myAccountHeader } from "@/mocks/myAccount.mocks";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { getErrorMessage } from "@/utils/helpers";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/SnackbarContext";
import { AlertColor } from "@mui/material";
import { Permission } from "@/constants/patient-communication-permission.constant";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(
  () => import("Host/ConfirmationModal"),
  { ssr: false }
) as React.FunctionComponent<ConfirmationModalProps>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

function Demographic() {
  const [canSave, canUpdate, canDelete, canActivate] = 
  useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.PATIENT_COMMUNICATION.CONTACT_INFO,
    })
  ) as boolean[];
  const [open, setOpen] = useState(false);
  const [data, setData] = useState([]);
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [dataCount, setDataCount] = React.useState<number>(0);
  const [orderBy, setOrderBy] = React.useState<string | null>(null);
  const [order, setOrder] = React.useState<Order | null>(null);
  const [action, setAction] = React.useState<string>("");
  const [Id, setId] = React.useState<number>(0);
  const [loading, setLoading] = React.useState<boolean>(false);
  const { openDeleteModal, setOpenDeleteModal, deteteAction } =
    useDeleteModal(setId);
  const [viewActive, setViewActive] = useState(true);
  const {
    flag: switchValue,
    setFlag: setSwitchFlag,
    reactiveRecord,
  } = useSwitchControl(false, setViewActive);
  const [filters, setFilter] = useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(myAccountHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const { showSnackBar } = useSnackBar();
  const handleClose = () => {
    setOpen(false);
    setAction("");
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const fetchData = async () => {
    if (openDeleteModal || Id < 0) return;
    setLoading(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    try {
      const response = await GetDemographicData(
        viewActive,
        params,
        filters || ""
      );
      setData(response.data.Result.Results);
      setPage(response.data?.Result?.CurrentPage - 1);
      setDataCount(response.data?.Result?.RowCount);
      setLoading(false);
    } catch (error) {
      const message = getErrorMessage(error);
      setData([]);
      showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      setLoading(false);
    }
  };

  const actionOnEdit = (Id: number) => {
    setOpen(true);
    setAction("edit");
    setId(Id);
  };

  const actionOnDelete = (Id: number) => {
    setOpenDeleteModal(true);
    setId(Id);
  };

  const handleClickOnDeactivate = () => {
    setViewActive((prev) => !prev);
  };

  useEffect(() => {
    fetchData();
  }, [page, rowsPerPage, orderBy, order, openDeleteModal, viewActive, filters]);

  return (
    <>
      <Box className={styles.orderCommunicationHeader}>
        <Box className={styles.headerLeft}>
          <Typography className="iris_table_heading" component={"h3"}>
            Contact Information
          </Typography>
          <Button 
            onClick={() => {
              if (filters) {
                methods.reset();
              } else {
                fetchData();
              }
            }}
            className={styles.reloadButton}>
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="#7B7E7B"
              name="refresh_button"
            />
          </Button>
        </Box>
        <Box className={styles.headerRight}>
          {canActivate && (
            <BasicCheckbox
              checked={!viewActive}
              setChecked={setViewActive}
              handleChange={handleClickOnDeactivate}
              label="View Deactivated"
            />
          )}
          {canSave && (
            <Box onClick={() => setOpen(true)}>
              <Button className={styles.addButton}>Add</Button>
            </Box>
          )}
        </Box>
        {open && (
          <DemographicModal
            open={open}
            handleClose={handleClose}
            action={action}
            Id={Id}
            fetchData={fetchData}
          />
        )}
        {openDeleteModal && (
          <div data-testid="delete-confirm-modal">
            <ConfirmationModal
              content={errorMessage.INACTIVE_CONFIRMATION_MESSAGE}
              open={openDeleteModal}
              handleClose={() => {
                setOpenDeleteModal(false);
                setId(-1);
              }}
              performAction={deteteAction}
              Id={Id}
              btnOneText="CANCEL"
              btnTwoText="YES"
            />
          </div>
        )}
        {switchValue && (
          <div data-testid="delete-reactive-modal">
            <ConfirmationModal
              content={errorMessage.ACTIVE_CONFIRMATION_MESSAGE}
              open={switchValue}
              handleClose={() => {
                setSwitchFlag(false);
                setId(-1);
              }}
              performAction={reactiveRecord}
              Id={Id}
              btnOneText="CANCEL"
              btnTwoText="YES"
            />
          </div>
        )}
      </Box>
      <Box>
        <BasicTable
          {...demograpicMocks}
          rows={data}
          page={page}
          setPage={setPage}
          rowsPerPage={rowsPerPage}
          setRowsPerPage={rowsPerPageChange}
          dataCount={dataCount}
          handleRequestSort={handleRequestSort}
          actionOnEdit={actionOnEdit}
          actionOnDelete={actionOnDelete}
          deactive={!viewActive}
          setSwitchFlag={setSwitchFlag}
          setId={setId}
          handleFilterClick={methods.handleFilterClick}
          canActivate={canActivate}
          canUpdate={canUpdate}
          canDelete={canDelete}
          orderBy={orderBy}
          order={order}
          activeId={Id}
          loading={loading}
        />
        {anchorEl ? (
          <TableFilter
            open={filterOpen}
            anchorEl={anchorEl}
            handleClose={methods.handleFilterClose}
            options={filterOptions}
            filterStateValues={activeFilter}
            setFilterStateValues={methods.setFilterStateValue}
            handleFilterClear={methods.handleFilterClear}
            data-testid="table-filter"
          />
        ) : null}
      </Box>
    </>
  );
}

export default Demographic;
