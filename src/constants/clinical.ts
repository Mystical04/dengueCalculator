import { FluidRateOption } from "@/types/dengue";

// Guideline the formulas and fluid rates below come from, shown on the Results
// page. Change it only when those values are updated to match a new edition.
export const CPG_SOURCE_LABEL =
  "Based on CPG Management of Dengue Infection in Adults, 3rd Edition (2015)";

export const WEIGHT_MIN_KG = 20;
export const WEIGHT_MAX_KG = 300;
export const HEIGHT_MIN_CM = 100;
export const HEIGHT_MAX_CM = 250;

// CPG Management of Dengue Infection in Adults (3rd Edition), Table 7.
export const BMI_UNDERWEIGHT_MAX = 18.5; // BMI below this is Underweight
export const BMI_OVERWEIGHT_MIN = 27.5; // BMI at/above this is Overweight
// Between the two bounds is Normal. Overweight uses Adjusted Body Weight
// (ABW) for fluid calculation; Normal/Underweight use Actual Body Weight.

// Ordered lowest to highest rate. `requiresShock` rates only show when
// Shock Status = Yes.
export const FLUID_RATES: FluidRateOption[] = [
  { id: "rate-1.2", label: "1.2 cc/kg/hour", ccPerKg: 1.2, mode: "hourly", durationLabel: "per hour" },
  { id: "rate-1.5", label: "1.5 cc/kg/hour", ccPerKg: 1.5, mode: "hourly", durationLabel: "per hour" },
  { id: "rate-2", label: "2 cc/kg/hour", ccPerKg: 2, mode: "hourly", durationLabel: "per hour" },
  { id: "rate-3", label: "3 cc/kg/hour", ccPerKg: 3, mode: "hourly", durationLabel: "per hour" },
  { id: "rate-5", label: "5 cc/kg/hour", ccPerKg: 5, mode: "hourly", durationLabel: "per hour" },
  { id: "rate-7", label: "7 cc/kg/hour", ccPerKg: 7, mode: "hourly", durationLabel: "per hour" },
  { id: "rate-10", label: "10 cc/kg/hour", ccPerKg: 10, mode: "hourly", durationLabel: "per hour", requiresShock: true },
  { id: "bolus-20", label: "20 cc/kg", ccPerKg: 20, mode: "bolus", durationLabel: "within 15–30 minutes", requiresShock: true },
];
