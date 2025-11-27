import { Box, Button, Card, TextField } from "@mui/material"
import style from "./StoreSearch.module.scss";
import { useState } from "react";

export const StoreSearch = (props: { locationFinderSubheading: string, locationFinderHeading: string, locationFinderButtonText: string, setSearchText: (text: string) => void }) => {
    const [inputValue, setInputValue] = useState("");


    const handleSearch = () => {
        props.setSearchText(inputValue.trim());
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    return (
        <Card className={style.storeSearchContainer} elevation={0}>
            <Box className={style.smallTitle} dangerouslySetInnerHTML={{ __html: props.locationFinderSubheading }}></Box>
            <Box className={style.bigTitle} dangerouslySetInnerHTML={{ __html: props.locationFinderHeading }}></Box>
            <Box className={style.searchBar}>
                <TextField onKeyPress={handleKeyPress} value={inputValue} onChange={(e) => setInputValue(e.target.value)} className={style.textfield} placeholder="Enter City / State or Zip Code" />
                <Button
                    onClick={handleSearch}
                    variant="contained"
                    className={style.bookNowBtn}
                >
                    {props.locationFinderButtonText}
                </Button>
            </Box>
        </Card>
    )
}