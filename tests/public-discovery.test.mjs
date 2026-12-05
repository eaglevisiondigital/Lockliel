import assert from "node:assert/strict";
import test from "node:test";
import {
  findPublicResources,
  getPublicResource,
  identityResources,
  nextIdentityResource,
  publicResourcePath,
  publicResources,
  publicTopics,
  salvationResource,
} from "../lib/public-discovery.mjs";

test("public discovery exposes exactly the six approved resources", () => {
  assert.deepEqual(
    publicResources.map(({ slug, title, date, videoId }) => [slug, title, date, videoId]),
    [
      ["loved", "OUR IDENTITY IN CHRIST, LOVED, Day 27", "2023-10-10", "0smATMAQ46w"],
      ["righteous", "RIGHTEOUS IS WHO YOU ARE, Pt-1", "2026-09-23", "H4keFzlIgow"],
      ["blessed", "BLESSED IS WHO YOU ARE, Pt-1", "2026-09-24", "s3rELfpB2r0"],
      ["anointed", "ANOINTED IS WHO YOU ARE, Pt-1", "2026-09-25", "P3JDv6HI4Zs"],
      ["healed", "HEALED IS WHO YOU ARE: Look at Jesus, Week 2", "2026-10-03", "eVVZafN3li8"],
      ["salvation", "LOCKLIEL SHARABLE SALVATION / NEW LIFE IN CHRIST VIDEO", "2023-08-25", "df3lwtL_vPw"],
    ],
  );
  for (const resource of publicResources) {
    assert.equal(resource.videoUrl, `https://www.youtube.com/watch?v=${resource.videoId}`);
    assert.equal(getPublicResource(resource.slug), resource);
    assert.equal(publicResourcePath(resource.slug), `/resources/${resource.slug}`);
  }
  assert.equal(getPublicResource("unapproved"), undefined);
});

test("topic matching uses only explicit catalog associations", () => {
  const expected = [
    ["loved", ["loved"]],
    ["righteous", ["righteous"]],
    ["blessed", ["blessed"]],
    ["anointed", ["anointed"]],
    ["healed", ["healed"]],
    ["fear", []],
    ["healing", ["healed"]],
    ["salvation", ["salvation"]],
    ["purpose", []],
  ];
  assert.deepEqual(
    publicTopics.map(({ id }) => [id, findPublicResources(id).map(({ slug }) => slug)]),
    expected,
  );
  assert.deepEqual(findPublicResources("video"), []);
});

test("the identity facets form a complete rotation independent of the salvation entry", () => {
  assert.deepEqual(identityResources.map(({ facet }) => facet), ["Loved", "Righteous", "Blessed", "Anointed", "Healed"]);
  assert.deepEqual(
    identityResources.map((resource) => nextIdentityResource(resource)?.facet),
    ["Righteous", "Blessed", "Anointed", "Healed", "Loved"],
  );
  assert.equal(nextIdentityResource(salvationResource), undefined);
});
