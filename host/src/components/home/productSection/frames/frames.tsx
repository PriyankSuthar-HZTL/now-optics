import { AlertColor, Box, IconButton } from "@mui/material";
import React, { MutableRefObject, useEffect, useRef, useState } from "react";
import { generateProductLink, isDefaultImage } from "@/utils/common.utils";
import style from "./frames.module.scss";
import Link from "next/link";
import FrameLoaderImage from "@root/assets/Images/icons/frame-loader.svg";
import { VariantDTO, VariantProps } from "@/types/order-common.types";
import Image from "next/image";
import IconSVG from "@/components/iconsvg/IconSVG";
import ProductColor from "@/components/productColor/ProductColor";
import { incrementCount, decrementCount } from "@/store/reducer/favorite-products";
import { useAppDispatch } from "@/store/useStore";
import { useRecaptchaToken } from "@/hooks/useGoogleRecaptcha";
import { addProductToFavourite, deleteProductToFavourite } from "@/service/home.service";
import { ERROR_MESSAGE } from "@/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AddIcon from '@mui/icons-material/Add';

const FAVORITES_LS_KEY = "user-favorites";

function Frames(
    props: VariantProps & {
        carouselRef: MutableRefObject<HTMLDivElement | null>;
    }
) {
    const { product, variantColors } = props;
    const [variant, setVariant] = useState<VariantDTO>(product.variants?.[0]);
    const [indexOfColor, setIndexOfColor] = useState<number>(0);
    const productImage = variant.images ? variant.images[0] : FrameLoaderImage;
    const [imageSrc, setImageSrc] = useState<any>(FrameLoaderImage);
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

    const addToFavorites = async (captchaToken?: string): Promise<void> => {
        if (isUserLoggedIn) patientAddToFavorites(captchaToken);
        else guestAddToFavorites();
    };

    const removeFromFavorites = async (captchaToken?: string): Promise<void> => {
        if (isUserLoggedIn) patientRemoveFromFavorites(captchaToken);
        else guestRemoveFromFavorites();
    };


    const patientRemoveFromFavorites = async (
        captchaToken?: string
    ): Promise<void> => {
        if (!isProductInFavorites()) return;

        let token = captchaToken;
        if (typeof token !== "string") {
            token = await fetchRecaptchaToken("add_to_favorites");
        }
        try {
            const variantNumber = getVariantNumber();
            deleteProductToFavourite(variantNumber, token, false);
            unlike(getVariantNumber());
        } catch (err) {
            onRequestError(err as any);
        }
    };

    const guestRemoveFromFavorites = (): void => {
        if (isProductInFavorites()) unlike(variant.variantNumber);
    };

    const getVariantId = () => {
        return variant.variantId;
    };

    const getVariantNumber = () => {
        return variant.variantNumber;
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
            const variantNumber = getVariantNumber();

            addProductToFavourite(user.PatientId as string, variantId, user.StoreId as string, variantNumber, token, false);
            like(getVariantNumber());
        } catch (err) {
            onRequestError(err as any);
        }
    };

    const onRequestError = (error: any): void =>
        showSnackBar(
            error.response
                ? error.response?.data?.Error?.Description
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );

    const guestAddToFavorites = (): void => {
        if (!isProductInFavorites()) like(variant);
    };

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

    const isProductInFavorites = () => {
        if (isUserLoggedIn) return patientIsProductInFavorites();
        else return guestIsProductInFavorites();
    }

    const patientIsProductInFavorites = () => {
        const favoritesList = JSON.parse(localStorage.getItem(FAVORITES_LS_KEY) || "[]");
        return favoritesList.includes(variant.variantNumber);
    };

    const guestIsProductInFavorites = () => {
        const favoritesList = JSON.parse(localStorage.getItem(FAVORITES_LS_KEY) || "[]");
        const isInFavorites = favoritesList.find(
            (item: any) => item.variantNumber === variant.variantNumber
        );
        return isInFavorites !== undefined;
    }

    const addItemToFavorites = async () => {
        if (isProductInFavorites()) {
            const token = await fetchRecaptchaToken("remove_from_favorites");
            removeFromFavorites(token);
        } else {
            const token = await fetchRecaptchaToken("add_to_favorites");
            addToFavorites(token);
        }
    };

    const changeVariant = (colorIndex: number) => {
        setVariant(product.variants[colorIndex]);
        setIndexOfColor(colorIndex);
    };

    const showActiveBorder = (index: number) => {
        if (indexOfColor === index) {
            return true;
        }
        return false;
    };

    const loadProductImageData = (hoveredColorIndex: number) => {
        const image = new window.Image();
        image.onload = () => {
            setImageSrc(image.src);
        };
        image.src =
            hoveredColorIndex && hoveredColorIndex > -1
                ? product.variants[hoveredColorIndex] && product.variants[hoveredColorIndex].images ? product.variants[hoveredColorIndex].images[0] : FrameLoaderImage
                : productImage;
    };

    useEffect(() => {
        if (product && imageRef.current && props.carouselRef.current) {
            const observer = new IntersectionObserver(
                (e) => {
                    const v = e[0];
                    if (v && v.isIntersecting) {
                        loadProductImageData(-1);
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
        <Box key={product.uniqueId}>
            <Link
                href={{
                    pathname: `/product/${generateProductLink(
                        variant.modelnumber,
                        variant.vTitle,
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
                    variant.vTitle,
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
                                id={`product${product.uniqueId}`}
                                className={style.productImageStyle}
                            >
                                <Image
                                    ref={imageRef}
                                    alt={variant.vTitle}
                                    className={style.productImage}
                                    width={404}
                                    height={200}
                                    layout="responsive"
                                    src={imageSrc}
                                    onMouseEnter={() => {
                                        const images = product.variants[0].images;
                                        if (images && images[1])
                                            setImageSrc(images[1]);
                                    }}
                                    onMouseLeave={() => {
                                        const images = product.variants[0].images;
                                        if (images && images[0])
                                            setImageSrc(images[0]);
                                    }}
                                />
                            </div>
                        )}
                        <Box>
                            <div className={style.colorsContainer}>
                                <div className={style.body__colors}>
                                    {variantColors?.map((color, idx) => {
                                        return (
                                            <ProductColor
                                                key={idx}
                                                color={color}
                                                index={idx}
                                                getActiveBorder={() => showActiveBorder(idx)}
                                                changeVariant={() => {
                                                    changeVariant(variantColors?.indexOf(color));
                                                }}
                                                mouseEnter={() => {
                                                    loadProductImageData(idx);
                                                }}
                                                mouseLeave={() => {
                                                    loadProductImageData(-1);
                                                }}
                                            />
                                        );
                                    })}
                                </div>
                                <div className={style.actionContainer}>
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
                            </div>
                        </Box>
                        <Box className={style.body__row}>
                            <div>
                                <p className={style.body__name}>
                                    {variant.title || variant.modelnumber}
                                </p>
                                <p className={style.body__brand}>
                                    {variant.brand || ""}
                                </p>
                            </div>
                            <p
                                className={`${style["body__prices-group"]} ${style["body__prices-group--desktop"]}`}
                            >
                                {variant.price &&
                                    variant.price > 0 &&
                                    variant.price != variant.ourPrice && (
                                        <span className={style["body__price-line-through"]}>
                                            ${variant.price}
                                        </span>
                                    )}

                                <span className={style["body__price"]}>
                                    $
                                    {variant.ourPrice && variant.ourPrice > 0
                                        ? variant.ourPrice
                                        : "0.00"}
                                </span>
                            </p>
                        </Box>
                        <button
                            className={`${style["glasses__try-on"]} ${style["glasses__try-on--desktop"]}`}
                        >Try it on!</button>
                    </Box>
                </Box>
            </Link>
        </Box>
    );
}

export default Frames;
