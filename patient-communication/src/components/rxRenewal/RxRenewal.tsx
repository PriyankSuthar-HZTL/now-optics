import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import BasicCheckbox from "../checkbox/BasicCheckbox";
import styles from "../orderCommunication/OrderCommunication.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import RxRenewalModal from "./RxRenewalModal";
import useTableUtilities from "@/hooks/useTableUtilities";
import useDeleteModal from "@/hooks/useDeleteModal";
import useSwitchControl from "@/hooks/useSwitchControl";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import BasicTable from "../common/table/BasicTable";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { getErrorMessage } from "@/utils/helpers";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { GetRxRenewal } from "@/service/patientCommunication.service";
import { AlertColor } from "@mui/material";
import { useSnackBar } from "@/contexts/SnackbarContext";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { errorMessage } from "@/constants/messages.constants";
import { RxRenewalHeader, RxRenewalMock } from "@/mocks/rxRenewal.mocks";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-communication-permission.constant";

const ConfirmationModal = dynamic(
  () => import("Host/ConfirmationModal"),
  { ssr: false }
) as React.FunctionComponent<ConfirmationModalProps>;

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

function RxRenewal() {
  const [canSave, canUpdate, canDelete, canActivate] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.PATIENT_COMMUNICATION.RXRENEWAL,
    })
  ) as boolean[];

  const [open, setOpen] = useState(false);
  const [viewActive, setViewActive] = useState(true);
  const {
    data,
    setData,
    page,
    setPage,
    rowsPerPage,
    setRowsPerPage,
    dataCount,
    setDataCount,
    orderBy,
    setOrderBy,
    order,
    setOrder,
    loading,
    setLoading
  } = useTableUtilities([], 0, 5, 0, null, null);

  const [action, setAction] = React.useState<string>("");
  const [Id, setId] = React.useState<number>(0);
  const { openDeleteModal, setOpenDeleteModal, deteteAction } =
    useDeleteModal(setId);
  const {
    flag: switchValue,
    setFlag: setSwitchFlag,
    reactiveRecord,
  } = useSwitchControl(false, setViewActive);
  const { showSnackBar } = useSnackBar();

  const [filters, setFilter] = useState("");

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(RxRenewalHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handleClickOnDeactivate = () => {
    setViewActive(!viewActive);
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

  const actionOnEdit = (Id: number) => {
    setOpen(true);
    setAction("edit");
    setId(Id);
  };

  const handleClose = () => {
    setOpen(false);
    setAction("");
  };

  const fetchData = async () => {
    if (openDeleteModal || Id < 0) return;
    setLoading(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    try {
      const response = await GetRxRenewal(viewActive, params, filters || "");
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

  const actionOnDelete = (Id: number) => {
    setOpenDeleteModal(true);
    setId(Id);
  };

  useEffect(() => {
    fetchData();
  }, [page, rowsPerPage, orderBy, order, openDeleteModal, viewActive, filters]);

  return (
    <div>
      <Box className={styles.orderCommunicationHeader}>
        <Box className={styles.headerLeft}>
          <Typography className="iris_table_heading" component={"h3"}>
            RX Renewal
          </Typography>
          <Button
            onClick={() => {
              if (filters) {
                methods.reset();
              } else {
                fetchData();
              }
            }}
            className={styles.reloadButton}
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
        <Box className={styles.headerRight}>
          <BasicCheckbox
            checked={!viewActive}
            setChecked={setViewActive}
            handleChange={handleClickOnDeactivate}
            label="View Deactivated"
          />
          {canSave && (
            <Box onClick={() => setOpen(true)}>
              <Button className={styles.addButton}>Add</Button>
            </Box>
          )}
        </Box>
        {open && (
          <RxRenewalModal
            open={open}
            handleClose={handleClose}
            Id={Id}
            action={action}
            fetchData={fetchData}
          />
        )}
        {openDeleteModal && (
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
          {...RxRenewalMock}
          rows={data}
          page={page}
          setPage={setPage}
          rowsPerPage={rowsPerPage}
          setRowsPerPage={rowsPerPageChange}
          dataCount={dataCount}
          handleRequestSort={handleRequestSort}
          actionOnDelete={actionOnDelete}
          actionOnEdit={actionOnEdit}
          deactive={!viewActive}
          setSwitchFlag={setSwitchFlag}
          setId={setId}
          handleFilterClick={methods.handleFilterClick}
          canUpdate={canUpdate}
          canActivate={canActivate}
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
    </div>
  );
}

//TODO: add permissions
export default RxRenewal;
