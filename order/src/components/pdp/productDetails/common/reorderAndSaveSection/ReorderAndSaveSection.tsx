import style from "./ReorderAndSaveSection.module.scss";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  FrequencyDTO,
  ReorderAndSaveSectionProps,
} from "@/types/ProductDetail.types";
import { Button, Menu, MenuItem, Tooltip } from "@mui/material";
import QuestionIcon from "@root/assets/Images/icons/questionIcon.svg";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const ReorderAndSaveSection = (props: ReorderAndSaveSectionProps) => {
  const {
    easyReorderData,
    selectedFrequency,
    setSelectedFrequency,
    warningAlertForEasyReorder,
  } = props;
  const { showSnackBar } = useSnackBar();

  const [sortedFrequencies, setSortedFrequencies] = useState<
    FrequencyDTO[] | null
  >(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const [menuBtnText, setMenuBtnText] = useState<string>("Easy Reorder");

  useEffect(() => {
    if (easyReorderData) {
      const sorted = [...easyReorderData?.Frequencies].sort(
        (a, b) => b.MonthValue - a.MonthValue
      );
      setSortedFrequencies(sorted as FrequencyDTO[]);
    }
  }, [easyReorderData]);

  const handleFrequencyClick = (item: FrequencyDTO | null) => {
    if (warningAlertForEasyReorder) {
      return;
    } else if (item === null) {
      setMenuBtnText("Easy Reorder");
      setSelectedFrequency && setSelectedFrequency(null);
      handleClose();
    } else if (item?.MonthText) {
      handleClose();
      setMenuBtnText(item.MonthText);
      setSelectedFrequency && setSelectedFrequency(item);
    }
  };

  return (
    <div className={style.reorderAndSaveSectionContainer}>
      <div className={style.headingSection}>
        <div className={style.checkboxWrapper}>
          <div>
            <span className={style.discountText}>
              SAVE {easyReorderData?.CurrentDiscountPercentage}% MORE
            </span>
          </div>
        </div>
      </div>
      <div className={style.frequencySection}>
        <div>
          <Button
            id="basic-button"
            onClick={handleClick}
            endIcon={<KeyboardArrowDownIcon />}
          >
            {menuBtnText}
          </Button>
          <Menu
            id="basic-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            className={style.menu}
            classes={{ paper: style.menuPaper }}
            elevation={0}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
          >
            {sortedFrequencies?.map((item, index) => {
              return (
                <MenuItem
                  key={`menu_item_${index}`}
                  onClick={() => handleFrequencyClick(item)}
                  className={
                    selectedFrequency?.MonthValue === item.MonthValue
                      ? style.menuItemSelected
                      : ""
                  }
                >
                  {item.MonthText}
                </MenuItem>
              );
            })}
            {selectedFrequency && open && (
              <MenuItem
                onClick={() => handleFrequencyClick(null)} // Clear selection
                className={style.removeOption}
              >
                Remove
              </MenuItem>
            )}
          </Menu>
        </div>
      </div>
      <div className={style.redirectTextSection}>
        <Link
          href={"/reorder-save-contact-lenses/"}
          target="_blank"
          className={style.redirectText}
        >
          <Tooltip title="How it works">
            <Image
              src={QuestionIcon}
              alt="questionIcon"
              height={20}
              width={20}
            />
          </Tooltip>
        </Link>
      </div>
    </div>
  );
};

export default ReorderAndSaveSection;
