export type FamilyHead = (options: { id: string; title: string; description: string; ogTitle?: string; ogDescription?: string }) => string;

export type FamilyHeader = (options: {
  id: string;
  current?: string;
  links?: { href: string; say: string; group?: "resources"; also?: readonly string[] }[];
}) => string;
