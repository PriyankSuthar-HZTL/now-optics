import { Box, Button, Paper, Popper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material"
import style from "./EyeExam.module.scss";
import Image from "next/image";
import { EyeExamSectionData } from "@/service/ppc.service";
import { useState } from "react";

export const EyeExamTable = (props: { eyeExamSectionData: EyeExamSectionData }) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(anchorEl ? null : event.currentTarget);
    };

    const open = Boolean(anchorEl);

    return <Box className={style.eyeExamContainer}>
        <Box className={style.title} dangerouslySetInnerHTML={{ __html: props.eyeExamSectionData.heading }}></Box>
        <Box className={style.subTitle} dangerouslySetInnerHTML={{ __html: props.eyeExamSectionData.subHeading }}></Box>
        <Box className={style.iconContainer}>
            {props.eyeExamSectionData.features.map((feature, index) => (
                <Box className={style.imageContainer} key={index}>
                    <Box className={style.imageBox}>
                        <Image src={feature.image} height={feature.height} width={feature.width} alt=""></Image>
                    </Box>
                    <Box className={style.imageText} dangerouslySetInnerHTML={{ __html: feature.title }}></Box>
                </Box>
            ))}
        </Box>
        <Box className={style.tableContainer}>
            <table>
                <thead>
                    <tr className={style.tableHead}>
                        {props.eyeExamSectionData.table.head.map((header, index) => (
                            <th className={style.tableHead} key={index} align={index === 0 ? "left" : "center"}>
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {props.eyeExamSectionData.table.body.map((row) => (
                        <tr key={row.value1} className={style.tableBody}>
                            <td align="left" dangerouslySetInnerHTML={{ __html: row.value1 }}>
                            </td>
                            <td align="center" dangerouslySetInnerHTML={{ __html: row.value2 }}>
                            </td>
                            {!row.value3.includes("https://") ?
                                <td align="center" dangerouslySetInnerHTML={{ __html: row.value3 }}></td> :
                                <td align="center">
                                    <Image src={row.value3} alt="" width={14} height={14} />
                                </td>}
                        </tr>
                    ))}
                </tbody>
            </table>
            {props.eyeExamSectionData.disclaimerButton && (
                <Box className={style.disclaimerBtnBox}>
                    <Button
                        className={`${style.disclaimerBtn}`}
                        onClick={handleClick}
                    >
                        {props.eyeExamSectionData.disclaimerButton}
                    </Button>
                </Box>
            )}
            {props.eyeExamSectionData.disclaimerText && (
                <Popper
                    open={open}
                    anchorEl={anchorEl}
                    placement="bottom-start"
                    className={style.popperContainer}
                >
                    <Box
                        className={"popperDiv popperDivMob"}
                        dangerouslySetInnerHTML={{ __html: props.eyeExamSectionData.disclaimerText as string }}
                    ></Box>
                </Popper>
            )}
        </Box>
    </Box>
}