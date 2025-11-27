import { timezoneConverter } from "@root/host/src/utils/timezone.utils";

export const currentTime = (timeZone: string, show: boolean = true) => {
    let timeZoneObj: { timeZone: string } = { timeZone: '' };
    const timeZoneValue = timezoneConverter(timeZone)
    if (timeZoneValue) {
        timeZoneObj = { timeZone: timeZoneValue };
    }
    if (show)
        return new Date().toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true, ...timeZoneObj });
    else
        return new Date().toLocaleString('en-US', { ...timeZoneObj });

}

export function formatAMPM(date: Date) {
    let hours = date.getHours();
    let minutes: string | number = date.getMinutes();
    let ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    minutes = minutes < 10 ? '0' + minutes : minutes;
    let strTime = hours + ':' + minutes + ' ' + ampm;
    return strTime;
}



export function getShortDay(timeZone: string) {
    // const date = new Date();
    const date = new Date(currentTime(timeZone, false));
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dayName = days[date.getDay()];
    return dayName;
}



export function checkTime(timeZone: string) {
    const today = new Date(currentTime(timeZone, false));
    const date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
    const dateTime = new Date(date + ' ' + formatAMPM(today));
    const startTime = new Date(date + ' ' + '09:00');
    const endTime = new Date(date + ' ' + '19:00');
    return dateTime >= startTime && dateTime <= endTime;
}
