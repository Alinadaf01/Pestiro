import nextConfig from "@pestiro/config/eslint/next";

export default [
  ...nextConfig,
  {
    // The storefront is a port of the PESTIRO design files (design-src/*.dc.html), whose inline
    // styles use the brandbook's palette (#2B3122, #B99756, #F8F7F1, …) directly. The ported
    // views, containers and shell keep those values verbatim so they stay diffable against the
    // design; the same colours live as tokens in packages/tokens for new code.
    files: ["src/views/**", "src/containers/**", "src/components/**", "src/app/not-found.tsx"],
    rules: { "@pestiro/no-hardcoding/no-hex-colors": "off" },
  },
];
