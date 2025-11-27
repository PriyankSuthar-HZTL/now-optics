import React, { useEffect } from "react";
import PayInformationHeader from "./payInformationHeader/PayInformationHeader";
import {
  DeletePayInfoApi,
  GetAllPayInformationWithGrid,
} from "@/service/payInformation.service";
import BasicTable from "@/components/common/table/BasicTable";
import {
  PayInformationCol,
  PayInformationColForUpdate,
} from "@/mocks/payinformation.mock";
import useTableUtilities from "@/hooks/useTableUtilities";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import PayInformationModal from "./payInformationModal/PayInformationModal";
import Button from "@mui/material/Button";
import style from "./PayInformation.module.scss";
import dynamic from "next/dynamic";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import {
  PayInformationFormDTO,
  PayInformationpropsDTO,
} from "@/types/PayInformation.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { getPayInformationForEditSync } from "@/utils/helper";
import { SetupUserConstants } from "@/constants/user.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

function PayInformation(props: PayInformationpropsDTO) {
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
  } = useTableUtilities([], 0, 5, 0, null, null);
  const [open, setOpen] = React.useState(false);
  const [Id, setId] = React.useState<number>(0);
  const [openDeleteModal, setOpenDeleteModal] = React.useState(false);
  const [selectedRow, setSelectedRow] =
    React.useState<PayInformationFormDTO | null>(null);
  const { showSnackBar } = useSnackBar();

  const handleClose = () => {
    setOpen(false);
    setSelectedRow(null);
    setId(0);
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
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);

    const response = await GetAllPayInformationWithGrid(params, props.doctorId);
    setData(response.data.Result.Results);
    setPage(response.data?.Result?.CurrentPage - 1);
    setDataCount(response.data?.Result?.RowCount);
  };

  const actionOnDelete = (id: number) => {
    setId(id);
    setOpenDeleteModal(true);
  };

  const actionOnEdit = (Id: number) => {
    let findObj = props.payinformationArray.find((data) => data.Id === Id);
    let prefilledData = getPayInformationForEditSync(findObj);
    setSelectedRow(prefilledData);
    setOpen(true);
    setId(Id);
  };

  const deteteActionSync = () => {
    if (props.action === SetupUserConstants.ADD_UPDATE_STATUS.ADD) {
      const updatedPayInfoAfterDelete = props.payinformationArray.filter(
        (data) => data.Id !== Id
      );
      props.setPayinformationArray(updatedPayInfoAfterDelete);
      setId(0);
    } else if (
      props.action === SetupUserConstants.ADD_UPDATE_STATUS.UPDATE &&
      Id !== 0
    ) {
      DeletePayInfoApi(Id)
        .then((res) => {
          const data = res?.data;
          showSnackBar(
            data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          setId(0);
        })
        .catch((err) => {
          setId(0);
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
    setOpenDeleteModal(false);
  };

  //TODO: Do necesssary changes when Edit and Delete flow is implemented
  useEffect(() => {
    if (props.action === SetupUserConstants.ADD_UPDATE_STATUS.UPDATE) {
      fetchData();
    }
  }, [page, rowsPerPage, orderBy, order, Id, open, openDeleteModal]);

  const columns =
    props.action === SetupUserConstants.ADD_UPDATE_STATUS.UPDATE
      ? PayInformationColForUpdate
      : PayInformationCol;
  return (
    <div data-testid="pay-information">
      <PayInformationHeader
        header={[
          { label: "PRT", description: "Pay Rate Type" },
          { label: "BRP Exam", description: "Bonus Rate Per Exam" },
          { label: "BEL", description: "Bonus Exam Limit" },
          { label: "MEAR", description: "MRS Exam Audit Rate" },
          { label: "MERWA", description: "MRS Exam Rate When Audited" },
          { label: "CLEPR", description: "Contact Lens Exam Pay Rate" },
        ]}
      />

      <div
        data-testid="add-btn"
        onClick={() => setOpen(true)}
        className={style.headerRight}
      >
        <Button className={style.addButton}>Add</Button>
      </div>
      <div data-testid="pay-information-table">
        <BasicTable
          {...columns}
          rows={
            props.action === SetupUserConstants.ADD_UPDATE_STATUS.UPDATE
              ? data
              : props.payinformationArray
          }
          page={page}
          setPage={setPage}
          rowsPerPage={rowsPerPage}
          setRowsPerPage={rowsPerPageChange}
          dataCount={dataCount}
          handleRequestSort={handleRequestSort}
          action={props.action}
          actionOnDelete={actionOnDelete}
          actionOnEdit={actionOnEdit}
          orderBy={orderBy}
          order={order}
        />
      </div>
      {open && (
        <div data-testid="primary-modal-payinformation">
          <PrimaryModal
            modalOpen={open}
            setModalOpen={setOpen}
            modalInner={
              <PayInformationModal
                action={props.action}
                handleClose={handleClose}
                payinformationArray={props.payinformationArray}
                setPayinformationArray={props.setPayinformationArray}
                prefilledFormData={selectedRow}
                Id={Id}
                doctorId={props.doctorId}
              />
            }
          />
        </div>
      )}
      {openDeleteModal && (
        <div data-testid="delete-confirm-modal">
          <ConfirmationModal
            content="Are you sure you want to delete this pay information record?"
            open={openDeleteModal}
            handleClose={() => {
              setOpenDeleteModal(false);
              setId(0);
            }}
            performAction={deteteActionSync}
            Id={Id}
            btnOneText="CANCEL"
            btnTwoText="YES"
          />
        </div>
      )}
    </div>
  );
}

export default PayInformation;
