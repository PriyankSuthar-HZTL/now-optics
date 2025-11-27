import React from "react";
import style from "./OperationCommand.module.scss";
import OperationCommandHeader from "./OperationCommandHeader";
import OperationCommandContent from "./OperationCommandContent";


const OperationCommand = () => {
  return (
    <div className={style.operationCommandWrapper}>
      <OperationCommandHeader />
      <OperationCommandContent />
    </div>
  );
};

export default OperationCommand;
