
import { EncryptDataType } from '@/types/guided-sales.types';
import CJ from 'crypto-js';


export const encryptMeetingData= (data: EncryptDataType) => {
    let hash = CJ.AES.encrypt(JSON.stringify(data), process.env.NEXT_PUBLIC_MEETING_DATA_SECRET as string);
    return hash.toString();
}

export const decryptMeetingData= (encryptedId: string) => {
    let bytes = CJ.AES.decrypt(encryptedId, process.env.NEXT_PUBLIC_MEETING_DATA_SECRET as string);

    return bytes.toString(CJ.enc.Utf8);
}