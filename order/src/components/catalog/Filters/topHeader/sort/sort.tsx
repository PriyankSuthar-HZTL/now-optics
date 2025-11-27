import React, { FunctionComponent } from "react";
import {
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  useMediaQuery,
} from "@mui/material";
import i18n from "@root/host/src/language/i18n";
import { SortProps } from "@/types/catalog.type";
import style from "./sort.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { isOTC } from "@root/host/src/utils/common.utils";
import { useRouter } from "next/router";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

function Sort(props: SortProps) {
  const {
    anchorEl,
    open,
    handleClose,
    handleClickSortBy,
    sortField,
    isContactLense,
  } = props;
  const router = useRouter();
  const ASCENDING = "sortingPrice asc";
  const DESCENDING = "sortingPrice desc";
  const ALPHABETICAL_ASCENDING = "title asc";
  const ALPHABETICAL_DESCENDING = "title desc";

  const isMobile = useMediaQuery("(max-width:600px)");
  const [selectedSort, setSelectedSort] = React.useState<string | null>(
    sortField
  );

  const handleSortChange = () => {
    if (selectedSort) handleClickSortBy(selectedSort);
    handleClose();
  };

  return (
    <div>
      {!isMobile && (
        <Menu
          id="sortby-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          className={style.sortMenu}
          anchorOrigin={{
            vertical: "bottom", // Where the anchor is
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top", // Where the menu appears from
            horizontal: "right",
          }}
          MenuListProps={{
            "aria-labelledby": "sortby-button",
          }}
          sx={{
            "& .MuiMenuItem-root": {
              fontSize: "12px",
              fontWeight: 500,
              padding: "8px 16px",
              display: "flex",
              alignItems: "center",
              width: "170px",
              justifyContent: "center",
              color: "var(--secondary-text)",
              textTransform: "uppercase",
              height: "43px",
              fontFamily: "Poppins, sans-serif",
              "&:hover": {
                backgroundColor: "rgba(0, 0, 0, 0.08)",
              },
            },
            "& .MuiPaper-root": {
              borderRadius: "8px",
              marginTop: "10px",
            },
            "& .MuiList-root": {
              padding: "0",
            },
          }}
        >
          {!isContactLense && !isOTC(router) && (
            <>
              <MenuItem
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  backgroundColor:
                    sortField === ASCENDING ? "rgba(0, 0, 0, 0.16)" : undefined,
                }}
                onClick={() => {
                  handleClickSortBy(ASCENDING);
                  handleClose();
                }}
              >
                <span>{i18n.t("PRODUCTS.PRICE_LTH")}</span>
              </MenuItem>
              <MenuItem
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  backgroundColor:
                    sortField === DESCENDING
                      ? "rgba(0, 0, 0, 0.16)"
                      : undefined,
                }}
                onClick={() => {
                  handleClickSortBy(DESCENDING);
                  handleClose();
                }}
              >
                <span>{i18n.t("PRODUCTS.PRICE_HTL")}</span>
              </MenuItem>
            </>
          )}

          <MenuItem
            sx={{
              display: "flex",
              justifyContent: "space-between",
              backgroundColor:
                sortField === ALPHABETICAL_ASCENDING
                  ? "rgba(0, 0, 0, 0.16)"
                  : undefined,
            }}
            onClick={() => {
              handleClickSortBy(ALPHABETICAL_ASCENDING);
              handleClose();
            }}
          >
            <span>{"Alphabetical A-Z"}</span>
          </MenuItem>
          <MenuItem
            sx={{
              display: "flex",
              justifyContent: "space-between",
              backgroundColor:
                sortField === ALPHABETICAL_DESCENDING
                  ? "rgba(0, 0, 0, 0.16)"
                  : undefined,
            }}
            onClick={() => {
              handleClickSortBy(ALPHABETICAL_DESCENDING);
              handleClose();
            }}
          >
            <span>{"Alphabetical Z-A"}</span>
          </MenuItem>
        </Menu>
      )}
      {isMobile && (
        <Box
          className={`${style.sortMobile} ${
            open ? style.sortOpen : style.sortClose
          }`}
        >
          <Box className={style.sortSlider}>
            <div className={style.header}>
              <h2>Sort By</h2>
              <IconButton
                className={style.closeIcon}
                onClick={() => handleClose()}
              >
                <IconSVG
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="var(--black)"
                  name="modal_cross"
                />
              </IconButton>
            </div>

            <Box className={style.sortList}>
              {!isContactLense && !isOTC(router) && (
                <>
                  <Box
                    className={`${style.sortItem} ${
                      selectedSort === ASCENDING ? style.active : ""
                    }`}
                    onClick={() => {
                      setSelectedSort(ASCENDING);
                    }}
                  >
                    {i18n.t("PRODUCTS.PRICE_LTH")}
                  </Box>
                  <Box
                    className={`${style.sortItem} ${
                      selectedSort === DESCENDING ? style.active : ""
                    }`}
                    onClick={() => {
                      setSelectedSort(DESCENDING);
                    }}
                  >
                    {i18n.t("PRODUCTS.PRICE_HTL")}
                  </Box>
                </>
              )}
              <Box
                className={`${style.sortItem} ${
                  selectedSort === ALPHABETICAL_ASCENDING ? style.active : ""
                }`}
                onClick={() => {
                  setSelectedSort(ALPHABETICAL_ASCENDING);
                }}
              >
                {"Alphabetical A-Z"}
              </Box>
              <Box
                className={`${style.sortItem} ${
                  selectedSort === ALPHABETICAL_DESCENDING ? style.active : ""
                }`}
                onClick={() => {
                  setSelectedSort(ALPHABETICAL_DESCENDING);
                }}
              >
                {"Alphabetical Z-A"}
              </Box>
            </Box>
            <Button
              variant="contained"
              color="primary"
              className={style.seeResultsButton}
              onClick={handleSortChange}
            >
              See Results
            </Button>
          </Box>
        </Box>
      )}
    </div>
  );
}

export default Sort;
