import React from 'react'
import { Box, TableContainer, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material'
import styles from './PriceList.module.scss'
import style from '../Five9.module.scss'
import dynamic from 'next/dynamic';
import { NO_RECORD_FOUND } from "../../../../../host/src/constants/common.constants";
import { LoadingScreenPropsDTO } from "../../../../../host/src/types/loadingScreen.types";
const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
    ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;
import { FiveNinePriceItemsDTO, headertblDTO, priceListDTO, priceListTblDTO } from '@/types/five9.type'

type Props = {}

function PriceList({ getPriceListTblData }: priceListDTO) {
    return (
        <Box
            className={`${style.main} cardSection ${style.boxContainer}`}
            sx={{ marginRight: "20px" }}
        >
            <div className={styles.contentHeading}>Price List</div>

            <div className="iris_table">
                {getPriceListTblData.map((itemP: priceListTblDTO, key: number) => {
                    const headerObj = [
                        { headerName: itemP.EnglishDescription, width: '42.5%' },
                        { headerName: 'Price', width: '10%' },
                        { headerName: itemP.SpanishDescription, width: '42.5%' }
                    ];
                    return (
                        <TableContainer sx={{ overflow: "auto", marginTop: "0.1rem" }} key={key}>
                            <Table sx={{ minWidth: 500 }}>
                                <TableHead>
                                    <TableRow>
                                        {headerObj.map((header: headertblDTO, index: number) => (
                                            <TableCell key={index} className="tableHeadContent" align="justify" sx={{ width: header.width }}>
                                                <div className="textIconWrapper">

                                                    <span className="tableHeadText">{header.headerName}</span>

                                                </div>
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {getPriceListTblData[key].FiveNinePriceItems.length !== 0 ? (
                                        getPriceListTblData[key].FiveNinePriceItems?.map(
                                            (row: FiveNinePriceItemsDTO, index: number) => {
                                                return (
                                                    <TableRow
                                                        key={index}
                                                        data-testid="user-setup-user-table-rows"

                                                    >
                                                        <TableCell
                                                            align="justify"

                                                            className="tableRowContent"
                                                            data-testid={`table-cell-order-number`}
                                                        >


                                                            {row?.EnglishDescription}
                                                        </TableCell>
                                                        <TableCell
                                                            align="justify"
                                                            className="tableRowContent"
                                                            data-testid={`table-cell-store-number`}
                                                        >
                                                            {row?.Price}
                                                        </TableCell>
                                                        <TableCell
                                                            align="justify"
                                                            className="tableRowContent"
                                                            data-testid={`table-cell-dc`}
                                                        >
                                                            {row?.SpanishDescription}
                                                        </TableCell>


                                                    </TableRow>
                                                );
                                            }
                                        )
                                    ) : (

                                        <TableRow>
                                            <TableCell colSpan={3}>
                                                <span className={styles.loadingScreenText}>{NO_RECORD_FOUND} </span>
                                            </TableCell>
                                        </TableRow>
                                    )}

                                </TableBody>
                            </Table>
                        </TableContainer>
                    )
                })}

            </div>



        </Box>
    )
}

export default PriceList