export const categories = [
  { id: "all", title: "همه پروژه‌ها" },
  { id: "web", title: "طراحی سایت و اپ" },
  { id: "software", title: "نرم‌افزار اختصاصی" },
  { id: "network", title: "شبکه و سخت‌افزار" },
  { id: "automation", title: "اتصال و اتوماسیون" },
] as const;

export type Category = (typeof categories)[number]["id"];

export function categoryFromParam(value: string | null): Category {
  return categories.find(({ id }) => id === value)?.id ?? "all";
}
