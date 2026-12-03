// Blog posts come from MyJKKN (BLOG_SOURCE=myjkkn). Some of them state figures the college cannot support: "95% placement"
// (the NIRF 2026 filing says 97 of 124 graduates who sought placement = 78%), "500+ bed hospital on campus" (the NAAC SSR
// names Government Headquarters Hospital, Erode). They are corrected here
// when the post is read; nothing in MyJKKN is edited. Built 2026-12-03 from the live pages. A post rewritten at the source no
// longer matches and passes through unchanged. Delete a rule once the post itself is corrected in MyJKKN.

interface Correctable {
  slug: string;
  content: string;
}

type Rule = readonly [old: string, next: string];

const RULES: Readonly<Record<string, readonly Rule[]>> = {
  "dpharm-to-bpharm-lateral-entry-guide": [
    [
      "<strong>95% placement in 2024-25</strong> — average <strong>Rs 3.5 LPA</strong>, highest <strong>Rs 8 LPA</strong>",
      "78% placement in 2024-25 (97 of 124 graduates who sought it), with median salaries of Rs 4.40 lakh for B.Pharm, Rs 6.75 lakh for M.Pharm and Rs 4.42 lakh for Pharm.D",
    ],
  ],
};

export function withFactCorrections<T extends Correctable>(post: T): T {
  const rules = RULES[post.slug];
  if (!rules) return post;
  // split/join, not replace(): a "$" in the new text must stay a plain character.
  return { ...post, content: rules.reduce((text, [old, next]) => text.split(old).join(next), post.content) };
}
