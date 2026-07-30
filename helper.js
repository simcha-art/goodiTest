function calculateDaysFromJunFirst(timeISOString) {
    const now = new Date();
    const currentYearJun1 = `January 01, ${now.getFullYear()}`;
    const from = Date.parse(currentYearJun1);
    const until = Date.parse(timeISOString);
    const diff = until - from;
    const seconds = diff / 1000;
    const minutes = seconds / 60;
    const hours = minutes / 60;
    const days = hours / 24;

    return Math.round(days);
}

function isFirstDayInMonth(timeISOstring) {
    const date = timeISOstring.split("T")[0]
    const day = date.split("-")[2]
    if (day === "01"){
        return true
    }
    return false
}


function isPrimaryNumber(num) {
    const square = Math.round(Math.sqrt(num));
    for (let i = 2; i <= square; i++) {
        if (num / i === Math.round(num / i)) {
            return false;
        }
    }
    return true;
}


export {calculateDaysFromJunFirst, isPrimaryNumber, isFirstDayInMonth}