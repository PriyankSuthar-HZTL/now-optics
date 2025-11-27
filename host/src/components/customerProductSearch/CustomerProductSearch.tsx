import React from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import debounce from "lodash.debounce";
import style from "./CustomerProductSearch.module.scss";
import serachIcon from "../../../../assets/Images/icons/searchIcon.svg";
import closeIcon from "../../../../assets/Images/icons/close.svg";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { CustomerProductSearchProps, SearchResult } from "@/types/customerProductSearch.types";
import { Autocomplete, TextField, IconButton, Button, styled, useMediaQuery, Paper } from "@mui/material";

const ProductComponent = dynamic<CustomerProductSearchProps>(() => import("order/Search"), { ssr: false });

const CustomButton = styled(Button)({
    "&:hover": {
        backgroundColor: "transparent",
    },
});

export const CustomerProductSearch = ((props: { isInsideDrawer: boolean, closeDrawer?: (redirect: boolean) => void }) => {
    const { t } = useTranslation();
    const router = useRouter();
    const isMobile = useMediaQuery("(max-width:600px)");
    const [open, setOpen] = React.useState(props.closeDrawer ? true : false);
    const [searchResult, setSearchResult] = React.useState<SearchResult>({ products: [], numberOfProducts: 0 });
    const [inputValue, setInputValue] = React.useState("");
    const [search, setSearch] = React.useState("");

    const isSearchPage = () => router.pathname.includes("/search");

    const handleEnterKeyPress = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "Enter") {
            fetchResult(search, true);
        }
    };

    const handleSearchCLick = () => fetchResult(search, true);

    const clearSearch = () => setInputValue("");

    const fetchResult = React.useCallback(
        (searchTerm: string, redirect: boolean) => {
            if (searchTerm.trim() && searchTerm.trim().length > 1) {
                router.push(`/search?q=${searchTerm}`);
            }
        }, [router]);

    const resetSearch = () => {
        setOpen(false);
        setSearch("");
        setInputValue("");
        setSearchResult({ products: [], numberOfProducts: 0 });
    }

    const handleClick = () => {
        if (!isSearchPage()) {
            resetSearch();
            router.push("/search");
        }
    }

    const handleClose = () => {
        resetSearch();
        router.push("/");
    }

    const debouncedFetch = React.useMemo(() => debounce((value) => {
        fetchResult(value, false)
    }, 1000), []);

    React.useEffect(() => {
        debouncedFetch(search.trim());
        return () => debouncedFetch.cancel();
    }, [search, debouncedFetch]);


    React.useEffect(() => {
        if (!isSearchPage()) resetSearch();
    }, [router.pathname]);

    return <>
        <Autocomplete className="productSearchAutocomplete" sx={{ width: "100%" }}
            open={open}
            onOpen={() => { setOpen(isMobile ? true : false) }}
            onClose={() => null}
            onBlur={() => null}
            onKeyDown={handleEnterKeyPress}
            inputValue={inputValue}
            getOptionLabel={(option: any) => option.title}
            options={searchResult.products || []}
            filterOptions={(options, state) => options}
            onInputChange={(event: React.SyntheticEvent<Element, Event>, newInputValue: string) => {
                if (event && event.type === "change") {
                    setInputValue(newInputValue);
                    setSearch(newInputValue);
                }
            }}
            PaperComponent={() => null}
            renderOption={() => null}
            renderTags={() => null}
            renderInput={(params) => (
                <TextField
                    {...params}
                    placeholder="Search products, information and more"
                    onClick={handleClick}
                    InputProps={{
                        ...params.InputProps,
                        autoCapitalize: "none",
                        onTouchStart: (e) => e.preventDefault(),
                        endAdornment: (
                            <React.Fragment>
                                {!inputValue && <IconButton sx={{ margin: "0px -20px 0px 0px", padding: "0px" }} onClick={handleSearchCLick}>
                                    <Image src={serachIcon} width={14} height={15} alt="search-icon" />
                                </IconButton>}
                                {inputValue && <IconButton sx={{ margin: "0px -20px 0px 0px", padding: "0px" }} onClick={clearSearch}>
                                    <Image src={closeIcon} width={14} height={15} alt="close-icon" />
                                </IconButton>}
                            </React.Fragment>
                        ),
                    }}
                />
            )}
        />
        {!isMobile && isSearchPage() &&
            <CustomButton className={`${style.navLink} ${style.languageButton}`} onClick={handleClose}>
                X CLOSE
            </CustomButton>
        }
        {props.isInsideDrawer &&
            <Paper elevation={0} className={style.resultSection}>
                <ProductComponent searchResult={searchResult} resetSearch={resetSearch} closeDrawer={props.closeDrawer} isInsideDrawer={props.isInsideDrawer} />
            </Paper>
        }
    </>
})