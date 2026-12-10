import { BookOpen, Building2, FileText, Heart, House, Images, Palette, Phone, Users, Utensils, type LucideIcon } from "lucide-react";
import type { SectionId } from "./translations";

/** Иконка и цвет плитки для каждого раздела (мобильное меню, подвал). */
export const SECTION_META: Record<SectionId, { icon: LucideIcon; tile: string }> = {
  home: { icon: House, tile: "bg-sun-soft text-sun-deep" },
  about: { icon: Heart, tile: "bg-berry-soft text-berry-deep" },
  groups: { icon: Users, tile: "bg-sky-soft text-sky-deep" },
  education: { icon: BookOpen, tile: "bg-leaf-soft text-leaf-deep" },
  clubs: { icon: Palette, tile: "bg-peach-soft text-peach-deep" },
  nutrition: { icon: Utensils, tile: "bg-sun-soft text-sun-deep" },
  infrastructure: { icon: Building2, tile: "bg-sky-soft text-sky-deep" },
  gallery: { icon: Images, tile: "bg-berry-soft text-berry-deep" },
  documents: { icon: FileText, tile: "bg-leaf-soft text-leaf-deep" },
  contacts: { icon: Phone, tile: "bg-peach-soft text-peach-deep" },
};
