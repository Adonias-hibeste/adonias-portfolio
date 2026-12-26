/**
 * The site is rebuilt each time it is deployed, so the build date is the date it was last updated.
 * Dates are shown in Addis Ababa time.
 */
const now = new Date();
const timeZone = "Africa/Addis_Ababa";

export const lastUpdated = {
  iso: new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now),
  text: {
    en: new Intl.DateTimeFormat("en-GB", { timeZone, day: "numeric", month: "long", year: "numeric" }).format(now),
    am: new Intl.DateTimeFormat("am-ET", { timeZone, day: "numeric", month: "long", year: "numeric" }).format(now),
  },
  year: new Intl.DateTimeFormat("en-GB", { timeZone, year: "numeric" }).format(now),
};
