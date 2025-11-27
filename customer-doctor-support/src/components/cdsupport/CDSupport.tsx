import React from 'react'

type Props = {
    storeId: string,
    custph: string
}

const CDSupport = ({ storeId, custph }: Props) => {
    return (
        <div>storeId: {storeId} <br />
            customerPhoneNo: {custph}
        </div>
    )
}
export default CDSupport