export interface customPaginationDTO {
    dataCount: number,
    rowsPerPage: number,
    page: number,
    setPage: React.Dispatch<React.SetStateAction<number>>;
    setRowsPerPage: Function;
}
