/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "on-primary-container": "#ede0ff",
        "secondary-container": "#00e3fd",
        "error": "#ffb4ab",
        "error-container": "#93000a",
        "primary-fixed-dim": "#d2bbff",
        "on-tertiary-fixed-variant": "#860072",
        "on-tertiary-container": "#ffdcf0",
        "primary-container": "#7c3aed",
        "inverse-on-surface": "#2b3041",
        "on-tertiary": "#5f0050",
        "background": "#0e1323",
        "on-primary-fixed-variant": "#5a00c6",
        "tertiary-fixed-dim": "#ffade4",
        "surface-container-high": "#25293a",
        "on-primary": "#3f008e",
        "surface-bright": "#34394a",
        "primary": "#d2bbff",
        "secondary": "#bdf4ff",
        "on-background": "#dee1f9",
        "on-secondary": "#00363d",
        "surface-container-lowest": "#080d1d",
        "on-error": "#690005",
        "surface-container": "#1a1f30",
        "on-surface-variant": "#ccc3d8",
        "on-secondary-container": "#00616d",
        "tertiary-fixed": "#ffd7ef",
        "surface-variant": "#2f3446",
        "surface-container-highest": "#2f3446",
        "tertiary": "#ffade4",
        "secondary-fixed-dim": "#00daf3",
        "on-secondary-fixed-variant": "#004f58",
        "on-tertiary-fixed": "#3a0031",
        "surface": "#0e1323",
        "surface-container-low": "#161b2b",
        "primary-fixed": "#eaddff",
        "outline-variant": "#4a4455",
        "on-surface": "#dee1f9",
        "outline": "#958da1",
        "surface-tint": "#d2bbff",
        "inverse-surface": "#dee1f9",
        "on-error-container": "#ffdad6",
        "inverse-primary": "#732ee4",
        "on-primary-fixed": "#25005a",
        "tertiary-container": "#bd00a2",
        "surface-dim": "#0e1323",
        "secondary-fixed": "#9cf0ff",
        "on-secondary-fixed": "#001f24"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "panel-gap": "16px",
        "margin-mobile": "20px",
        "margin-desktop": "64px",
        "unit": "4px",
        "gutter": "24px"
      },
      fontFamily: {
        "headline-lg": ["Space Grotesk"],
        "headline-lg-mobile": ["Space Grotesk"],
        "label-caps": ["JetBrains Mono"],
        "body-md": ["Geist"],
        "display-lg": ["Space Grotesk"],
        "terminal-code": ["JetBrains Mono"]
      },
      fontSize: {
        "headline-lg": ["40px", { lineHeight: "1.2", fontWeight: "600" }],
        "headline-lg-mobile": ["32px", { lineHeight: "1.2", fontWeight: "600" }],
        "label-caps": ["12px", { lineHeight: "1.0", fontWeight: "700" }],
        "body-md": ["16px", { lineHeight: "1.5", fontWeight: "400" }],
        "display-lg": ["72px", { lineHeight: "1.1", letterSpacing: "-0.04em", fontWeight: "700" }],
        "terminal-code": ["14px", { lineHeight: "1.6", letterSpacing: "0.02em", fontWeight: "400" }]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}

