/**
 * Returns true during the Christmas season (December 1 through January 5).
 * Automatically stops on January 6 until the next December.
 */
export function isChristmasSeason(date: Date = new Date()): boolean {
    const month = date.getMonth(); // 0 = Jan, 11 = Dec
    const day = date.getDate();

    return month === 11 || (month === 0 && day <= 5);
}
