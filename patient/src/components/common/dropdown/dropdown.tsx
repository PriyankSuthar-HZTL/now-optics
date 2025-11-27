import React, { useState, useRef, useEffect } from "react";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import { Button, Popover } from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import style from "./dropdown.module.scss";
const MultiColumnDropdown = ({
  onChange,
  leftOptions,
  rightOptions,
  value,
  error,
  disabled,
  containsZero,
}: {
  onChange: (value: string | number) => void;
  leftOptions: (string | number)[];
  rightOptions: (string | number)[];
  value: string | number;
  error: boolean;
  disabled: boolean;
  containsZero?: boolean;
}) => {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [selectedValue, setSelectedValue] = useState<string | number>("");
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleOpen = () => {
    setAnchorEl(buttonRef.current);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  useEffect(() => {
    setSelectedValue(value);
  }, [value]);
  const handleOptionClick = (option: string | number) => {
    onChange(option);
    setSelectedValue(option);
    handleClose();
  };

  const getButtonWidth = () => {
    const buttonRect = buttonRef.current?.getBoundingClientRect();
    return buttonRect?.width;
  };

  const formatSelectedValue = (selectedValue: string | number) => {
    if (selectedValue === "") {
      return "select";
    }
    const numValue = +selectedValue;
    if (numValue === 0) {
      return numValue.toFixed(2);
    }
    return numValue > 0 ? `+${numValue.toFixed(2)}` : numValue.toFixed(2);
  };

  return (
    <div className={style.multiColumnSelect}>
      <FormControl>
        <Button
          onClick={handleOpen}
          ref={buttonRef}
          className={`${style.dropdownButton} ${
            error ? style.dropdownButtonError : ""
          }${disabled ? style.dropdownButtonDisabled : ""}`}
          disabled={disabled}
          endIcon={anchorEl ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
        >
          {formatSelectedValue(selectedValue)}
        </Button>
        <Popover
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          anchorReference="anchorEl"
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "left",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "left",
          }}
          slotProps={{
            paper: {
              style: {
                width: getButtonWidth(),
                minWidth: "fit-content",
              },
            },
          }}
          style={{
            zIndex: 2003
          }}
        >
          <div>
            {containsZero && (
              <MenuItem
                onClick={() => handleOptionClick("0.00")}
                className={style.headValue}
              >
                0.00
              </MenuItem>
            )}
            <div
              style={{
                display: "flex",
                marginLeft: -16,
                marginRight: -16,
                padding: "0px 25px",
              }}
            >
              {leftOptions && leftOptions.length > 0 && (
                <div style={{ flex: 1 }}>
                  {leftOptions.map((option, index) => (
                    <MenuItem
                      key={index}
                      onClick={() => handleOptionClick(option)}
                    >
                      {(+option)?.toFixed(2)}
                    </MenuItem>
                  ))}
                </div>
              )}
              {rightOptions && rightOptions.length > 0 && (
                <div style={{ flex: 1 }}>
                  {rightOptions.map((option, index) => (
                    <MenuItem
                      key={index}
                      onClick={() => handleOptionClick(option)}
                    >
                      +{(+option)?.toFixed(2)}
                    </MenuItem>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Popover>
      </FormControl>
    </div>
  );
};

export default MultiColumnDropdown;
