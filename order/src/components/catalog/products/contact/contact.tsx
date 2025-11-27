import { Box, IconButton } from "@mui/material";
import React, { useEffect, useState } from "react";
import style from "./contact.module.scss";
import Link from "next/link";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import Image from "next/image";
import { useAppSelector } from "@/hooks/useStore";
import { useUserContext } from "@/contexts/user/user.context";
import { IUnbxd } from "@root/host/src/types/unbxd.type";
import { generateProductLink } from "@root/host/src/utils/common.utils";
import { getUnbxd } from "@root/host/src/utils/unbxdController.utils";
import { useRouter } from "next/router";
import { useFramesHead } from "@/contexts/Frames/frameHead";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { getContactLensImage } from "@/utils/productSearch.utils";
import { ContactProps } from "@/types/catalog.type";
import { getDetails } from "@root/host/src/utils/getSessionData";
import ClLoader from "@root/assets/Images/icons/cl-loader.svg";

const Contact = (props: ContactProps) => {
  const { data, key, isContactLens, isOtc } = props;
  const productImage = getContactLensImage(data) || ClLoader;
  const [imageSrc, setImageSrc] = useState<any>(ClLoader);
  const router = useRouter();
  const [userRole, setUserRole] = useState();
  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);
  const { isUser } = useUserContext();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const { addToFavorites, isProductInFavorites, removeFromFavorites } =
    useFramesHead(isContactLens, isOtc);

  useEffect(() => {
    getDetails().then((user) => {
      setUserRole(user?.authData?.userType ? user?.authData?.userType : null);
    });
  }, []);

  const loadProductImageData = () => {
    const image = new window.Image();
    image.onload = () => {
      setImageSrc(image.src);
    };
    image.src = productImage;
  };

  useEffect(() => {
    if (props.data) {
      loadProductImageData();
    }
  }, [props.data]);

  const getUnbxdCategoryPath = () =>
    `categoryPath:\"${data.categoryPath[
    data.categoryPath.toString().includes("EyeCareProducts") ? 0 : 2
    ]
    }\"`;

  const productClickAnalytics = () => {
    const payload = {
      pid: `${data.uniqueId}`,
      requestId: `${localStorage.getItem("unbxd-request-id")}`,
      page: getUnbxdCategoryPath(),
      page_type: "BOOLEAN",
    };
    const Unbxd: IUnbxd | null = getUnbxd();
    if (!isUser.associate) {
      if (Unbxd && typeof Unbxd.track === "function") {
        Unbxd.track("click", payload);
      } else {
        console.error("unbxdAnalytics.js is not loaded!");
      }
    }
  };

  const addItemToFavorites = async () => {
    if (isProductInFavorites) {
      const token = await fetchRecaptchaToken("remove_from_favorites");
      removeFromFavorites(token);
    } else {
      const token = await fetchRecaptchaToken("add_to_favorites");
      addToFavorites(token);
    }
  };

  const getMaxQtyVariant = (data: any) => {
    let maxElement = data.variants[0];
    for (let variant of data.variants) {
      if (
        parseInt(variant.sale_quantity) > parseInt(maxElement.sale_quantity)
      ) {
        maxElement = variant;
      }
    }
    return maxElement;
  };

  const pathname: string = `/product/${generateProductLink(
    data?.modelnumber,
    data?.title,
    getMaxQtyVariant(data)?.sku,
    data?.productgroup
  )}`;

  const query = {
    pid: data?.modelnumber,
    ...router?.query,
  };

  return (
    <Box className={style.contact} onClick={productClickAnalytics}>
      <Box className={style.action}>
        {isUser.patient ? (
          <IconButton
            aria-label="Favorite"
            className={`${style.favorite} ${isProductInFavorites ? style.activeFavorite : ""
              }`}
            onClick={() => addItemToFavorites()}
          >
            {isProductInFavorites ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
        ) : (
          <></>
        )}
      </Box>

      <Link
        onClick={() => props.handleRedirect ? props.handleRedirect("*") : null}
        href={{
          pathname,
          query,
        }}
        as={pathname}
      >
        <Box className={style.product} key={key}>
          <Box className={style.imageWrapper}>
            <div
              id={`product${props.data.modelnumber}`}
              className={style.productImageStyle}
            >
              <Image
                alt={data?.title}
                className={style.productImage}
                width={517}
                height={150}
                src={imageSrc}
              />
            </div>
          </Box>
          <Box className={style.colorDivWrapper}>
            <Box className={style.productName}>{data?.title}</Box>
          </Box>
        </Box>
      </Link>
    </Box>
  );
};

export default Contact;
