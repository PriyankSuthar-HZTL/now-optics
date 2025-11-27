import React from "react";
import { TableRow, TableCell, TextField } from "@mui/material";
import { formatNumber } from "@/utils/common.utils";
import style from "../InsuranceBenefitModal.module.scss";

interface CollapsableInsuranceRowProps {
  OrderCartProductId: number | string;
  ProductType: string;
  ProductName: string | null;
  ProductCode: string | null;
  ProductRetailPrice: number;
  Savings: number;
  PatientResponsibility: number;
  Copay: number | null;
  CopayInString?: string | null;
  IsCopayFieldDisabled?: boolean;
}

function CollapsableInsuranceRow(prop: {
  data: CollapsableInsuranceRowProps[];
  changeCopay: (rootIndex: number, subIndex: number, value: string) => void;
  rootIndex: number;
  copayOnInputChange: (
    rootIndex: number,
    subIndex: number,
    value: string
  ) => void;
  copayDisabled: boolean;
}) {
  const { data, copayDisabled } = prop;

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    subIndex: number
  ) => {
    let value = event.target.value;
    value = value.replace(/[^0-9.]/g, "");
    const parts = value.split(".");
    if (parts.length > 1) {
      value = `${parts[0]}.${parts[1].slice(0, 2)}`;
    }
    prop.copayOnInputChange(prop.rootIndex, subIndex, value);
  };

  const collapseUi = data.map((item, index) => {
    return (
      <TableRow key={item.OrderCartProductId}>
        <TableCell className={`tableRowContent`}></TableCell>
        <TableCell className="tableRowContent">{item.ProductName}</TableCell>
        <TableCell className="tableRowContent">
          {formatNumber(item.ProductRetailPrice)}
        </TableCell>
        <TableCell className="tableRowContent" data-testid={`rowData-copy`}>
          <TextField
            size="small"
            type="text"
            value={item?.CopayInString ? item?.CopayInString : ""}
            onChange={(e) => {
              handleInputChange(e, index);
            }}
            onBlur={(e) => {
              let val = e.target.value;
              val = parseFloat(val).toFixed(2);
              prop.changeCopay(prop.rootIndex, index, val);
            }}
            disabled={copayDisabled || item.IsCopayFieldDisabled}
            className={`${
              copayDisabled || item.IsCopayFieldDisabled ? style.copayInput : ""
            }`}
          />
        </TableCell>
        <TableCell className="tableRowContent">
          {formatNumber(item.PatientResponsibility)}
        </TableCell>
        <TableCell className="tableRowContent">
          {formatNumber(item.Savings)}
        </TableCell>
        <TableCell className="tableRowContent" colSpan={2}></TableCell>
      </TableRow>
    );
  });
  return <>{collapseUi}</>;
}

export default CollapsableInsuranceRow;
