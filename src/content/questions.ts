import groups from "./faq.json";

// Public answer IDs stay stable when categories or questions are reordered.
export const faqSections = groups;

const byId = new Map(
  groups.flatMap((group) => group.items.map((item) => [item.id, item] as const)),
);

export function findQuestion(id: string) {
  return byId.get(id);
}
