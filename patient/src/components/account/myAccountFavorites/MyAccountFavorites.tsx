import * as React from "react";
import {
  Box,
  Table,
  Typography,
  TableContainer,
  TableRow,
  TableBody,
  TableCell,
  Button,
  AlertColor,
} from "@mui/material";
import style from "./MyAccountFavorites.module.scss";
import {
  MyAccountContextDTO,
  MyAccountFavoritesDTO,
  Order,
} from "@/types/MyAccount.types";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  deleteMyAccountFavorite,
  getMyAccountFavorites,
} from "@/service/myAccountProfile.service";
import { useMyAccount } from "@/contexts/MyAccount/MyAccountContext";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
  LOADING,
} from "@root/host/src/constants/common.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import dayjs from "dayjs";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { useRouter } from "next/router";
import {
  SEE_ALL_CONTACTS_PATH,
  SEE_ALL_FRAMES_PATH,
} from "@/constants/account.constants";
import { generateProductLink, getDefaultStoreIdFromLocalStorage } from "@root/host/src/utils/common.utils";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import Image from "next/image";
import { decrementCount } from "@root/host/src/store/reducer/favorite-products";
import { useAppDispatch } from "@root/host/src/store/useStore";
import { ImageUrlConstants } from "@root/host/src/constants/image.url.constants";

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

export const MyAccountFavorites = () => {
  const dispatch = useAppDispatch();
  const loading = useAxiosLoader();
  const [favoritesData, setFavoritesData] = React.useState<
    MyAccountFavoritesDTO[]
  >([]);
  const [page, setPage] = React.useState<number>(0);
  const [favoritesCount, setFavoritesCount] = React.useState<number | null>(
    null
  );
  const [selectedVariantNumber, setSelectedVariantNumber] =
    React.useState<string>("");
  const [selectedMasterProductId, setSelectedMasterProductId] =
    React.useState<boolean>(false);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [deleteFavoriteModal, setDeleteFavoriteModal] = React.useState(false);
  const [order, setOrder] = React.useState<Order | null>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Id");
  const [selectedFavoriteId, setSelectedFavoriteId] = React.useState<number>(0);
  const [patientId, setPatientId] = React.useState<string>("");
  const [storeId, setStoreId] = React.useState<string>(
    getDefaultStoreIdFromLocalStorage().toString()
  );
  const { showSnackBar } = useSnackBar();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const router = useRouter();
  const userData: MyAccountContextDTO | undefined = useMyAccount();

  React.useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [
    typeof window !== "undefined" && localStorage?.getItem("selectedStore"),
    router?.query?.id,
  ]);
  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };
  const getFavoritesData = (patientId: string) => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getMyAccountFavorites(patientId, params, storeId)
      .then((res) => {
        const result = res.data?.Result;
        setFavoritesData(result?.Results);
        setFavoritesCount(result?.RowCount);
      })
      .catch((err) => {
        setFavoritesCount(0);
        showSnackBar(
          err.response
            ? err.response.data.Error.Description
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const removeFavoritesFromLocalStorage = (Id: string) => {
    let data = localStorage.getItem("user-favorites");
    if (data) {
      const favorites = JSON.parse(data);
      data = JSON.stringify(favorites.filter((item: string) => item !== Id));
      localStorage.setItem("user-favorites", data);
    }
  };

  const deleteFavorite = async () => {
    const token = await fetchRecaptchaToken("deleteFavorite");
    deleteMyAccountFavorite(
      selectedVariantNumber,
      patientId,
      token,
      selectedMasterProductId
    )
      .then((res) => {
        const skuOfDeletedItem = favoritesData.find(
          (item) => item.Id === selectedFavoriteId
        );
        if (skuOfDeletedItem) {
          removeFavoritesFromLocalStorage(skuOfDeletedItem?.Sku + "");
          removeFavoritesFromLocalStorage(
            skuOfDeletedItem?.masterProductId + ""
          );
        }
        setDeleteFavoriteModal(false);
        if (page > 0 && favoritesData.length === 1) {
          setPage(page - 1);
        } else {
          getFavoritesData(userData?.authData?.PatientId as string);
        }
        showSnackBar(
          res.data?.Result?.SucessMessage
            ? res.data.Result.SucessMessage
            : "Favourite deleted successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        dispatch(decrementCount());
      })
      .catch((err) => {
        setDeleteFavoriteModal(false);
        showSnackBar(
          err.response
            ? err.response.data.Error.Description
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  React.useEffect(() => {
    if (patientId) {
      getFavoritesData(patientId);
    }
  }, [patientId, page, rowsPerPage, storeId]);

  React.useEffect(() => {
    if (userData?.patientId) {
      setPatientId(userData.patientId);
    }
  }, [userData]);
  function handleDelete(
    Id: number,
    variantNumber: string,
    masterProductId: string
  ): void {
    setSelectedFavoriteId(Id);
    setSelectedVariantNumber(variantNumber);
    setDeleteFavoriteModal(true);
    if (masterProductId) setSelectedMasterProductId(true);
    else setSelectedMasterProductId(false);
  }
  const seeAllFrames = () => {
    router.push(SEE_ALL_FRAMES_PATH);
  };
  const seeAllContacts = () => {
    router.push(SEE_ALL_CONTACTS_PATH);
  };
  function handleAddToCart(
    modelnumber: string,
    sku: string,
    title: string,
    productCode: string
  ): void {
    router.push(
      {
        pathname: `/product/${generateProductLink(
          modelnumber,
          title,
          sku,
          productCode
        )}`,
        query: {
          sku: sku,
        },
      },
      `/product/${generateProductLink(modelnumber, title, sku, productCode)}`
    );
  }

  return (
    <Box
      className={`cardSection ${style.myAccountFavoritesWrapper}`}
      data-testid="my-account-favorites"
    >
      <div className={style.favoritesInnerWrapper}>
        <h2 className="iris_table_heading">Favorites</h2>
        <div className={`iris_table`}>
          <TableContainer sx={{ overflow: "auto" }}>
            <Table aria-label="simple table" className={style.table}>
              <TableBody>
                {favoritesData.map((item: MyAccountFavoritesDTO, index) => (
                  <TableRow
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    key={item.Id + item.ProductName}
                    className={style.tableRow}
                  >
                    <TableCell className={style.productImage}>
                      <Box className={style.likeIcon}>
                        <IconSVG
                          width="18"
                          height="16"
                          viewBox="0 0 18 16"
                          fill="var(--primary-color)"
                          name="like_fill_icon"
                        />
                      </Box>
                      <div className={style.imageDiv}>
                        <Image
                          src={
                            item.ProductThumbnailImageUrl ||
                            ImageUrlConstants.DEFAULT_PRODUCT_IMAGE
                          }
                          alt="product"
                          height={200}
                          width={200}
                          layout="responsive"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                          }}
                          className={style.imageThubmnail}
                        />
                      </div>
                    </TableCell>
                    <TableCell className={style.descriptionWrapper}>
                      <Typography className={style.productName}>
                        {item.BrandDescription}
                      </Typography>
                      <Typography className={style.description}>
                        {item.ProductName}
                      </Typography>
                    </TableCell>
                    <TableCell className={style.dateWrapper}>
                      <Typography className={style.dateAdded}>
                        Item Added On{" "}
                        {dayjs(item.CreatedOn).format(DATE_FORMAT)}
                      </Typography>
                    </TableCell>
                    <TableCell className={style.buttons}>
                      <div className={style.actionButtonWrapper}>
                        <Button
                          className={style.addToCartBtn}
                          onClick={() =>
                            handleAddToCart(
                              item?.ModelNumber,
                              item?.Sku,
                              item?.Title,
                              item?.ProductCode
                            )
                          }
                        >
                          Add to Cart
                        </Button>
                        <Button
                          data-testid={`deleteFavoriteBtn-${index}`}
                          className={style.deleteBtn}
                          onClick={() =>
                            handleDelete(
                              item.Id as number,
                              item?.ProductCode || item?.masterProductId,
                              item?.masterProductId as string
                            )
                          }
                        >
                          Remove
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {favoritesData.length === 0 && loading && (
                  <LoadingScreen screenType={LOADING} />
                )}
              </TableBody>
            </Table>
          </TableContainer>
          {favoritesData.length > 0 && (
            <CustomTablePagination
              dataCount={favoritesCount ? favoritesCount : 0}
              page={page}
              setPage={setPage}
              setRowsPerPage={rowsPerPageChange}
              rowsPerPage={rowsPerPage}
            />
          )}
          {favoritesCount === 0 && favoritesData.length === 0 && (
            <>
              <p>You haven{"'"}t added any items to your favorites yet.</p>
              <Button
                className={style.appointmentBtn}
                tabIndex={0}
                onClick={() => router.push("/catalog/all-frames/")}
              >
                <span>SHOP NOW</span>
              </Button>
            </>
          )}
        </div>
      </div>

      {deleteFavoriteModal && (
        <ConfirmationModal
          data-testid="deleteFavoriteModal"
          content="Are you sure you want to remove this favorite item?"
          open={deleteFavoriteModal}
          handleClose={() => {
            setDeleteFavoriteModal(false);
            setSelectedFavoriteId(0);
          }}
          performAction={deleteFavorite}
          Id={selectedFavoriteId}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
    </Box>
  );
};
