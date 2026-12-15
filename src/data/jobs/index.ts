import { bookingAffiliate } from "./booking-affiliate";
import { customerServiceChinese } from "./customer-service-chinese";
import { hrAdminChinese } from "./hr-admin-chinese";
import { onlineMarketing } from "./online-marketing";
import { telesalePartTime } from "./telesale-part-time";
import type { JobRecord } from "./types";

/** Display order on the site. Add a new job file, then list it here. */
export const jobRecords: JobRecord[] = [
  onlineMarketing,
  bookingAffiliate,
  telesalePartTime,
  customerServiceChinese,
  hrAdminChinese,
];

export type { Job, JobContent, JobRecord, EmploymentType } from "./types";
