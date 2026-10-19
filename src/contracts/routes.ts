import type { EditionId, RoleId } from "./ids";

export const routes = {
  home: () => "/",
  pathways: () => "/pathways",
  role: (id: RoleId) => `/roles/${id}`,
  edition: (id: EditionId) => `/editions/${id}`,
  play: (id: EditionId) => `/play/${id}`,
  compare: () => "/compare",
  methodology: () => "/methodology",
  glossary: () => "/glossary",
  trust: () => "/trust",
  pricing: () => "/pricing",
  contribute: () => "/contribute",
  join: () => "/join",
  educator: () => "/educator",
  editorial: () => "/editorial",
  admin: () => "/admin",
} as const;
