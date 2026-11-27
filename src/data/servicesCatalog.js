/**
 * Categorized service navigation & detail catalog for the Services dropdown
 * and individual `/services/[slug]` pages.
 */

import { STARTUP_CATEGORY } from "./catalog/startup";
import { REGISTRATIONS_CATEGORY } from "./catalog/registrations";
import { GST_CATEGORY } from "./catalog/gst";
import { INCOME_TAX_CATEGORY } from "./catalog/incomeTax";
import { COMPLIANCE_CATEGORY } from "./catalog/compliance";
import { MCA_CATEGORY } from "./catalog/mca";

export const SERVICE_CATEGORIES = [
  STARTUP_CATEGORY,
  REGISTRATIONS_CATEGORY,
  GST_CATEGORY,
  INCOME_TAX_CATEGORY,
  MCA_CATEGORY,
  COMPLIANCE_CATEGORY,
];

export const CATALOG_SERVICES = SERVICE_CATEGORIES.flatMap((cat) => cat.items);
