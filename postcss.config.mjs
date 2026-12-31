import browsers from "next/dist/shared/lib/modern-browserslist-target.js";

// Next.js drops its own PostCSS defaults as soon as a config file exists. The
// second and third plugins put those defaults back unchanged, so the public
// site's CSS compiles exactly as it did before Tailwind was added for the admin.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
    "next/dist/compiled/postcss-flexbugs-fixes": {},
    "next/dist/compiled/postcss-preset-env": {
      browsers,
      autoprefixer: { flexbox: "no-2009" },
      stage: 3,
      features: { "custom-properties": false },
    },
  },
};

export default config;
