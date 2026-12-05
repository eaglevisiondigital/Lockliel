/** @typedef {"Loved" | "Righteous" | "Blessed" | "Anointed" | "Healed"} IdentityFacet */

export const publicTopics = /** @type {const} */ ([
  { id: "loved", label: "Loved" },
  { id: "righteous", label: "Righteous" },
  { id: "blessed", label: "Blessed" },
  { id: "anointed", label: "Anointed" },
  { id: "healed", label: "Healed" },
  { id: "fear", label: "Fear" },
  { id: "healing", label: "Healing" },
  { id: "salvation", label: "Salvation" },
  { id: "purpose", label: "Purpose" },
]);

/** @typedef {(typeof publicTopics)[number]["id"]} PublicTopicId */
/**
 * @typedef {Readonly<{
 *   slug: string,
 *   title: string,
 *   date: string,
 *   videoId: string,
 *   videoUrl: string,
 *   facet: IdentityFacet | null,
 *   topics: readonly PublicTopicId[],
 * }>} PublicResource
 */

/** @type {readonly (PublicResource & { facet: IdentityFacet })[]} */
export const identityResources = [
  {
    slug: "loved",
    title: "OUR IDENTITY IN CHRIST, LOVED, Day 27",
    date: "2023-10-10",
    videoId: "0smATMAQ46w",
    videoUrl: "https://www.youtube.com/watch?v=0smATMAQ46w",
    facet: "Loved",
    topics: ["loved"],
  },
  {
    slug: "righteous",
    title: "RIGHTEOUS IS WHO YOU ARE, Pt-1",
    date: "2026-09-23",
    videoId: "H4keFzlIgow",
    videoUrl: "https://www.youtube.com/watch?v=H4keFzlIgow",
    facet: "Righteous",
    topics: ["righteous"],
  },
  {
    slug: "blessed",
    title: "BLESSED IS WHO YOU ARE, Pt-1",
    date: "2026-09-24",
    videoId: "s3rELfpB2r0",
    videoUrl: "https://www.youtube.com/watch?v=s3rELfpB2r0",
    facet: "Blessed",
    topics: ["blessed"],
  },
  {
    slug: "anointed",
    title: "ANOINTED IS WHO YOU ARE, Pt-1",
    date: "2026-09-25",
    videoId: "P3JDv6HI4Zs",
    videoUrl: "https://www.youtube.com/watch?v=P3JDv6HI4Zs",
    facet: "Anointed",
    topics: ["anointed"],
  },
  {
    slug: "healed",
    title: "HEALED IS WHO YOU ARE: Look at Jesus, Week 2",
    date: "2026-10-03",
    videoId: "eVVZafN3li8",
    videoUrl: "https://www.youtube.com/watch?v=eVVZafN3li8",
    facet: "Healed",
    topics: ["healed", "healing"],
  },
];

/** @type {PublicResource & { facet: null }} */
export const salvationResource = {
  slug: "salvation",
  title: "LOCKLIEL SHARABLE SALVATION / NEW LIFE IN CHRIST VIDEO",
  date: "2023-08-25",
  videoId: "df3lwtL_vPw",
  videoUrl: "https://www.youtube.com/watch?v=df3lwtL_vPw",
  facet: null,
  topics: ["salvation"],
};

/** @type {readonly PublicResource[]} */
export const publicResources = [...identityResources, salvationResource];

/** @param {string} topic */
export function findPublicResources(topic) {
  return publicResources.filter((resource) => resource.topics.some((id) => id === topic));
}

/** @param {string} slug */
export function getPublicResource(slug) {
  return publicResources.find((resource) => resource.slug === slug);
}

/** @param {PublicResource} resource */
export function nextIdentityResource(resource) {
  const index = identityResources.findIndex(({ slug }) => slug === resource.slug);
  return index === -1 ? undefined : identityResources[(index + 1) % identityResources.length];
}

/** @param {string} slug */
export function publicResourcePath(slug) {
  return `/resources/${encodeURIComponent(slug)}`;
}
