import { AlertColor, Box, IconButton } from "@mui/material";
import React, { MutableRefObject, useEffect, useRef, useState } from "react";
import { generateProductLink, isDefaultImage } from "@/utils/common.utils";
import style from "./contacts.module.scss";
import Link from "next/link";
import ClLoader from "@root/assets/Images/icons/cl-loader.svg";
import { VariantProps } from "@/types/order-common.types";
import Image from "next/image";
import IconSVG from "@/components/iconsvg/IconSVG";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AddIcon from '@mui/icons-material/Add';
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { useRecaptchaToken } from "@/hooks/useGoogleRecaptcha";
import { useAppDispatch } from "@/store/useStore";
import { addProductToFavourite, deleteProductToFavourite } from "@/service/home.service";
import { incrementCount, decrementCount } from "@/store/reducer/favorite-products";
import { ERROR_MESSAGE } from "@/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@/constants/common.constants";

const FAVORITES_LS_KEY = "user-favorites";

/**
 * Here `isOtc` is used for handling favourites when rendering all eyehealth products.
 */
function Contacts(
    props: VariantProps & {
        isOtc?: boolean;
        applyImgBGColor?: boolean;
        carouselRef: MutableRefObject<HTMLDivElement | null>;
    }
) {
    const { product, isOtc = false } = props;
    const variant = product.variants?.[0];
    const productImage = variant.images ? variant.images[0] : ClLoader;
    const [imageSrc, setImageSrc] = useState<any>(ClLoader);
    const [favorites, setFavorites] = React.useState<any[]>(JSON.parse(localStorage.getItem(FAVORITES_LS_KEY) || "[]"));
    const dispatch = useAppDispatch();
    const { fetchRecaptchaToken } = useRecaptchaToken();
    const { showSnackBar } = useSnackBar();
    const imageRef = useRef<null | HTMLImageElement>(null);

    const isUserLoggedIn =
        typeof window !== "undefined" &&
        localStorage.getItem("auth_status") === "authenticated";

    const userData =
        typeof window !== "undefined" &&
        localStorage.getItem("user");

    const user = JSON.parse(userData as string);

    const patientRemoveFromFavorites = async (
        captchaToken?: string
    ): Promise<void> => {
        if (!isProductInFavorites()) return;

        let token = captchaToken;
        if (typeof token !== "string") {
            token = await fetchRecaptchaToken("add_to_favorites");
        }
        try {
            const variantId = getVariantId();

            const varientWithMostSaleQuantity = isOtc?null:getVarientWithMostSaleQuantity()

            const varientRealId = isOtc
                ? variantId
                : varientWithMostSaleQuantity
                ? varientWithMostSaleQuantity.variantId
                : variantId;

            deleteProductToFavourite(
                varientRealId,
                token,
                true
            );
            unlike(varientRealId);
        } catch (err) {
            onRequestError(err as any);
        }
    };

    const guestRemoveFromFavorites = (): void => {
        if (isProductInFavorites()) unlike(variant.variantNumber);
    };

    const removeFromFavorites = async (captchaToken?: string): Promise<void> => {
        if (isUserLoggedIn) patientRemoveFromFavorites(captchaToken);
        else guestRemoveFromFavorites();
    };

    const addItemToFavorites = async () => {
        if (isProductInFavorites()) {
            const token = await fetchRecaptchaToken("remove_from_favorites");
            removeFromFavorites(token);
        } else {
            const token = await fetchRecaptchaToken("add_to_favorites");
            addToFavorites(token);
        }
    };

    const onRequestError = (error: any): void =>
        showSnackBar(
            error.response
                ? error.response?.data?.Error?.Description
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );

    const updateFavorites = (data: any): void => {
        localStorage.setItem(FAVORITES_LS_KEY, JSON.stringify(data));
        setFavorites(data);
    };

    const like = (data: any): void => {
        const favoritesList = JSON.parse(localStorage.getItem(FAVORITES_LS_KEY) || "[]");

        if (typeof data === "string") {
            updateFavorites([...favoritesList, data]);
        } else {
            const likedProduct = { ...data, addedOn: new Date().toISOString() };
            updateFavorites([...favoritesList, likedProduct]);
        }

        dispatch(incrementCount());
    };

    const unlike = (variantNumber: string): void => {
        const favoritesList = JSON.parse(localStorage.getItem(FAVORITES_LS_KEY) || "[]");

        updateFavorites(
            favoritesList.filter((fav: any) =>
                isUserLoggedIn
                    ? fav !== variantNumber
                    : fav.variantNumber !== variantNumber
            )
        );
        dispatch(decrementCount());
    };

    const getVariantId = () => {
        return variant.id;
    };

    const patientAddToFavorites = async (
        captchaToken?: string
    ): Promise<void> => {
        if (isProductInFavorites()) return;

        try {
            let token = captchaToken;
            if (typeof token !== "string") {
                token = await fetchRecaptchaToken("add_to_favorites");
            }

            const variantId = getVariantId();

            const varientWithMostSaleQuantity = isOtc?null:getVarientWithMostSaleQuantity()

            const varientRealId = isOtc
                ? variantId
                : varientWithMostSaleQuantity
                ? varientWithMostSaleQuantity.variantId
                : variantId;

            addProductToFavourite(
                user.PatientId as string,
                variantId,
                user.StoreId as string,
                varientRealId,
                token,
                true
            );
            like(varientRealId);
        } catch (err) {
            onRequestError(err as any);
        }
    };

    const getVarientWithMostSaleQuantity = () => {
        const variants = [...product.variants].sort(
            (a, b) =>
                parseInt((a)?.sale_quantity ?? "0") -
                parseInt((b)?.sale_quantity ?? "0")
        );

        return variants[variants.length - 1];
    };

    const patientIsProductInFavorites = () => {
        const favoritesList = JSON.parse(localStorage.getItem(FAVORITES_LS_KEY) || "[]");

        const variantId = getVariantId();

        const varientWithMostSaleQuantity = getVarientWithMostSaleQuantity();

        const varientRealId = isOtc
            ? variantId
            : varientWithMostSaleQuantity
            ? varientWithMostSaleQuantity.variantId
            : variantId;

        return favoritesList.includes(varientRealId);
    }

    const guestIsProductInFavorites = () => {
        const favoritesList = JSON.parse(localStorage.getItem(FAVORITES_LS_KEY) || "[]");
        const isInFavorites = favoritesList.find(
            (item: any) => item.id === variant.id
        );
        return isInFavorites !== undefined;
    }

    const isProductInFavorites = () => {
        if (isUserLoggedIn) return patientIsProductInFavorites();
        else return guestIsProductInFavorites();
    }

    const guestAddToFavorites = (): void => {
        if (!isProductInFavorites()) like(variant);
    };

    const addToFavorites = async (captchaToken?: string): Promise<void> => {
        if (isUserLoggedIn) patientAddToFavorites(captchaToken);
        else guestAddToFavorites();
    };

    const loadProductImageData = () => {
        const image = new window.Image();
        image.onload = () => {
            setImageSrc(image.src);
        };
        image.src = productImage;
    };

    useEffect(() => {
        if (product && imageRef.current && props.carouselRef.current) {
            const observer = new IntersectionObserver(
                (e) => {
                    const v = e[0];
                    if (v && v.isIntersecting) {
                        loadProductImageData();
                        observer.disconnect();
                    }
                },
                { root: props.carouselRef.current, threshold: 0.1 }
            );

            observer.observe(imageRef.current);

            return () => {
                observer.disconnect();
            };
        }
    }, [product]);

    return (
        <Box key={product.id}>
            <Link
                href={{
                    pathname: `/product/${generateProductLink(
                        variant.modelnumber,
                        (variant.vTitle ? variant.vTitle : variant.title),
                        variant.sku,
                        variant.productgroup
                    )}`,
                    query: {
                        pid: product.uniqueId,
                        sku: variant.sku,
                    },
                }}
                as={`/product/${generateProductLink(
                    variant.modelnumber,
                    (variant.vTitle ? variant.vTitle : variant.title),
                    variant.sku,
                    variant.productgroup
                )}`}
            >
                <Box className={style.product}>
                    <Box
                        className={`${style.imageWrapper} ${isDefaultImage(productImage) && style.noImageBg
                            }`}
                    >
                        {isDefaultImage(productImage) ? (
                            <IconSVG
                                width="136"
                                height="60"
                                viewBox="0 0 136 60"
                                fill="none"
                                fillP="#F9FAFC"
                                name="mountain_medium_icon"
                            />
                        ) : (
                            <div
                                id={`product${product.id}`}
                                className={`${style.productImageStyle} ${
                                    props.applyImgBGColor ? style.applyBackground : ""
                                }`}
                            >
                                <Image
                                    ref={imageRef}
                                    alt={(variant.vTitle ? variant.vTitle : variant.title) ?? ""}
                                    className={style.productImage}
                                    width={404}
                                    height={200}
                                    src={imageSrc}
                                />
                            </div>
                        )}
                        <Box>
                            <div
                                className={`${style.actionContainer} ${
                                    props.applyImgBGColor ? style.applyBackground : ""
                                }`}
                            >
                                {user?.userType !== "Associate" &&
                                    <IconButton
                                        aria-label="Favorite"
                                        className={isProductInFavorites() ? style.head__favorite : style.head__favoriteOutline}
                                        onClick={(event) => {
                                            event.preventDefault();
                                            event.stopPropagation();
                                            addItemToFavorites();
                                        }}
                                    >
                                        {isProductInFavorites() ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                                    </IconButton>
                                }
                                {user?.userType != "Associate" &&
                                    <IconButton
                                        aria-label="Add to cart"
                                        className={style.head__add}
                                    >
                                        <AddIcon />
                                    </IconButton>
                                }
                            </div>
                        </Box>
                        <Box className={style.body__row}>
                            <div>
                                <p className={style.body__name}>
                                    {product.title || product.modelnumber}
                                </p>
                                <p className={style.body__brand}>
                                    {product.brand || ""}
                                </p>
                            </div>
                        </Box>
                    </Box>
                </Box>
            </Link>
        </Box>
    );
}

export default Contacts;
