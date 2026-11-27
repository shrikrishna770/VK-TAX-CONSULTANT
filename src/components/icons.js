import { FileCheck, Calculator, ShieldCheck, Users, BarChart3, Building2, BadgeCheck, Award, Landmark } from "lucide-react";

const ICONS = { FileCheck, Calculator, ShieldCheck, Users, BarChart3, Building2, BadgeCheck, Award, Landmark };

export default function ServiceIcon({ name, size = 28 }) {
  const Icon = ICONS[name] || FileCheck;
  return <Icon size={size} aria-hidden="true" />;
}
