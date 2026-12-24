import { ColorTranslator } from "colortranslator";

export type Theme = {
  // Font
  fontFamily?: string;
  fontFamilyMonospace?: string;

  // Semantic colors
  colorAccentShade?: string;
  colorAccentShadeRgb?: string;
  colorAccentBorder?: string;
  colorAccentBorderRgb?: string;
  colorAccentBackground?: string;
  colorAccentBackgroundRgb?: string;

  colorPrimaryShade?: string;
  colorPrimaryShadeRgb?: string;
  colorPrimaryBorder?: string;
  colorPrimaryBorderRgb?: string;
  colorPrimaryBackground?: string;
  colorPrimaryBackgroundRgb?: string;

  colorSuccessShade?: string;
  colorSuccessShadeRgb?: string;
  colorSuccessBorder?: string;
  colorSuccessBorderRgb?: string;
  colorSuccessBackground?: string;
  colorSuccessBackgroundRgb?: string;

  colorWarningShade?: string;
  colorWarningShadeRgb?: string;
  colorWarningBorder?: string;
  colorWarningBorderRgb?: string;
  colorWarningBackground?: string;
  colorWarningBackgroundRgb?: string;

  colorDangerShade?: string;
  colorDangerShadeRgb?: string;
  colorDangerBorder?: string;
  colorDangerBorderRgb?: string;
  colorDangerBackground?: string;
  colorDangerBackgroundRgb?: string;

  // Special colors
  colorSubduedShade?: string;
  colorSubduedShadeRgb?: string;

  // Neutral colors
  colorEmptyShade?: string;
  colorEmptyShadeRgb?: string;
  colorLightShade?: string;
  colorLightShadeRgb?: string;
  colorMediumShade?: string;
  colorMediumShadeRgb?: string;
  colorDarkShade?: string;
  colorDarkShadeRgb?: string;
  colorDarkerShade?: string;
  colorDarkerShadeRgb?: string;
  colorFullShade?: string;
  colorFullShadeRgb?: string;

  // Text colors
  colorText?: string;
  colorTextRgb?: string;
  colorLabel?: string;
  colorLabelRgb?: string;

  // Border colors
  colorBorderMedium?: string;
  colorBorderMediumRgb?: string;
  colorBorderLight?: string;
  colorBorderLightRgb?: string;

  // Categorical colors
  // Interchangeable hue pairs for color-coding categories, e.g. a patch's background and icon.
  // Each pair is named after its hue rather than a meaning, since the hue is arbitrary.
  colorIndigoBackground?: string;
  colorIndigoText?: string;
  colorEmeraldBackground?: string;
  colorEmeraldText?: string;
  colorAmberBackground?: string;
  colorAmberText?: string;
  colorPinkBackground?: string;
  colorPinkText?: string;
  colorSkyBackground?: string;
  colorSkyText?: string;
  colorOrangeBackground?: string;
  colorOrangeText?: string;
  colorSlateBackground?: string;
  colorSlateText?: string;
  colorTealBackground?: string;
  colorTealText?: string;
  colorLimeBackground?: string;
  colorLimeText?: string;
  colorPurpleBackground?: string;
  colorPurpleText?: string;
  colorFuchsiaBackground?: string;
  colorFuchsiaText?: string;
  colorRedBackground?: string;
  colorRedText?: string;

  // Chart colors
  // An ordered palette for plotting data series, distinct from the categorical
  // chip hues above. Defaults come from the chart palette selected on
  // VuiContextProvider (see CHART_PALETTES); set these to override individual
  // entries. Capped at 8 — the practical limit for reliably telling categories
  // apart by color.
  colorChart1?: string;
  colorChart2?: string;
  colorChart3?: string;
  colorChart4?: string;
  colorChart5?: string;
  colorChart6?: string;
  colorChart7?: string;
  colorChart8?: string;
};

const fontFamily = `-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans",
  "Droid Sans", "Helvetica Neue", sans-serif`;

const fontFamilyMonospace = '"Roboto Mono", monospace';

export const toRgba = (hex: string, alpha: number) => {
  return new ColorTranslator(hex, { legacyCSS: true }).setA(alpha).RGBA;
};

export const toRgb = (hex: string) => {
  // Return as "r, g, b"
  return new ColorTranslator(hex, { legacyCSS: true }).RGB.slice(4, -1);
};

const colorAccent = "#7844cc";
const colorPrimary = "#0b54ec";
const colorSuccess = "#297102";
const colorWarning = "#875901";
const colorDanger = "#c31a20";

// Palette rule (System v1)
// - Hue: each colour takes its hue from the Vectara brand set (danger keeps VUI's red).
// - Shade (text, icons, solid fills): same lightness for every hue, 6:1 on white.
// - Background (tints): same lightness for every hue (OKLCH L 0.93), shade on it >= 4.6:1.
// - Border: shade at 50% opacity.
// - Neutrals: one hue (brand blue, OKLCH h 263) with near-zero chroma.

// Semantic colors
const colorAccentShade = colorAccent;
const colorAccentBorder = toRgba(colorAccent, 0.5);
const colorAccentBackground = "#eae3fe";

const colorPrimaryShade = colorPrimary;
const colorPrimaryBorder = toRgba(colorPrimary, 0.5);
const colorPrimaryBackground = "#dce8ff";

const colorSuccessShade = colorSuccess;
const colorSuccessBorder = toRgba(colorSuccess, 0.5);
const colorSuccessBackground = "#d6f1ce";

const colorWarningShade = colorWarning;
const colorWarningBorder = toRgba(colorWarning, 0.5);
const colorWarningBackground = "#ffe3c0";

const colorDangerShade = colorDanger;
const colorDangerBorder = toRgba(colorDanger, 0.5);
const colorDangerBackground = "#ffe0dc";

// Special colors
const colorSubduedShade = "#646d7f";

// Neutral colors
const colorEmptyShade = "#ffffff";
const colorLightShade = "#f2f4f9";
const colorMediumShade = "#cdcfd4";
const colorDarkShade = "#464b52";
const colorDarkerShade = "#1a1c1f";
const colorFullShade = "#0a0b0d";

// Border colors
const colorBorderLightShade = "#e4e6eb";

// Categorical colors
// Each hue pairs a tinted background with a saturated foreground for text and icons.
const colorIndigoBackground = "#dce8ff";
const colorIndigoText = "#0b54ec";
const colorEmeraldBackground = "#d6f1ce";
const colorEmeraldText = "#297102";
const colorAmberBackground = "#ffe3c0";
const colorAmberText = "#875901";
const colorPinkBackground = "#ffdee9";
const colorPinkText = "#b22b6f";
const colorSkyBackground = "#cbeeff";
const colorSkyText = "#016b8c";
const colorOrangeBackground = "#ffe1d1";
const colorOrangeText = "#a14a03";
const colorSlateBackground = "#dce2ec";
const colorSlateText = "#586377";
const colorTealBackground = "#c1f5e9";
const colorTealText = "#047062";
const colorLimeBackground = "#e8ecc2";
const colorLimeText = "#646705";
const colorPurpleBackground = "#eae3fe";
const colorPurpleText = "#7844cc";
const colorFuchsiaBackground = "#fddbfb";
const colorFuchsiaText = "#9d389c";
const colorRedBackground = "#ffe0dc";
const colorRedText = "#c31a20";

// Chart colors
// Each palette assigns the eight colorChart tokens, with a light and dark
// variant. VuiContextProvider applies the selected palette beneath the theme, so
// a theme can still override individual chart colors.
export type ChartPaletteName = "accessible" | "aesthetic";

type ChartColors = Pick<
  Theme,
  | "colorChart1"
  | "colorChart2"
  | "colorChart3"
  | "colorChart4"
  | "colorChart5"
  | "colorChart6"
  | "colorChart7"
  | "colorChart8"
>;

// Grounded in the Okabe-Ito colorblind-safe palette, ordered for maximum
// contrast between adjacent series and anchored to the brand's blue and purple.
// The light gold and pure black of the original palette are darkened and
// softened so they read on a light background.
const accessibleChartColors: ChartColors = {
  colorChart1: "#0072b2", // Blue, neighbors the brand primary.
  colorChart2: "#e69f00", // Orange.
  colorChart3: "#009e73", // Teal-green.
  colorChart4: "#cc79a7", // Mauve, echoes the brand accent.
  colorChart5: "#56b4e9", // Sky.
  colorChart6: "#d55e00", // Vermillion.
  colorChart7: "#9a8200", // Deep gold.
  colorChart8: "#3f4551" // Dark slate.
};

// Lighten the dark anchors so series stay legible on a dark background; the
// mid-toned hues fall through to their light-theme values.
const accessibleChartColorsDark: ChartColors = {
  ...accessibleChartColors,
  colorChart1: "#4aa3e0", // Blue.
  colorChart7: "#d4b400", // Gold.
  colorChart8: "#aab3c2" // Light slate.
};

// A vibrant palette that leads with the brand violet and pairs it with bright cool
// and warm hues of similar chroma (defined in OKLCH), so no series shouts over
// the others. Adjacent entries alternate cool and warm hues to stay distinct,
// but neighbors are closer in lightness than the accessible palette, so prefer
// that one where color-blind or grayscale legibility matters.
const aestheticChartColors: ChartColors = {
  colorChart1: "#844ef6", // Violet, echoes the brand accent.
  colorChart2: "#23b6f1", // Sky.
  colorChart3: "#fe7871", // Coral.
  colorChart4: "#2bb9a7", // Teal.
  colorChart5: "#f7ac4b", // Apricot.
  colorChart6: "#d555bf", // Orchid.
  colorChart7: "#76bb79", // Sage.
  colorChart8: "#63728e" // Slate.
};

// The same hues raised in lightness so they glow against a dark background.
const aestheticChartColorsDark: ChartColors = {
  colorChart1: "#9d7dff", // Violet.
  colorChart2: "#50c5fc", // Sky.
  colorChart3: "#fb8d85", // Coral.
  colorChart4: "#47cdba", // Teal.
  colorChart5: "#ffbc64", // Apricot.
  colorChart6: "#e674d0", // Orchid.
  colorChart7: "#89cf8b", // Sage.
  colorChart8: "#97a5bf" // Slate.
};

export const CHART_PALETTES: Record<ChartPaletteName, { light: ChartColors; dark: ChartColors }> = {
  accessible: { light: accessibleChartColors, dark: accessibleChartColorsDark },
  aesthetic: { light: aestheticChartColors, dark: aestheticChartColorsDark }
};

export const LIGHT_THEME: Theme = {
  // Font
  fontFamily,
  fontFamilyMonospace,

  // Semantic colors
  colorAccentShade,
  colorAccentShadeRgb: toRgb(colorAccentShade),
  colorAccentBorder,
  colorAccentBorderRgb: toRgb(colorAccentBorder),
  colorAccentBackground,
  colorAccentBackgroundRgb: toRgb(colorAccentBackground),

  colorPrimaryShade,
  colorPrimaryShadeRgb: toRgb(colorPrimaryShade),
  colorPrimaryBorder,
  colorPrimaryBorderRgb: toRgb(colorPrimaryBorder),
  colorPrimaryBackground,
  colorPrimaryBackgroundRgb: toRgb(colorPrimaryBackground),

  colorSuccessShade,
  colorSuccessShadeRgb: toRgb(colorSuccessShade),
  colorSuccessBorder,
  colorSuccessBorderRgb: toRgb(colorSuccessBorder),
  colorSuccessBackground,
  colorSuccessBackgroundRgb: toRgb(colorSuccessBackground),

  colorWarningShade,
  colorWarningShadeRgb: toRgb(colorWarningShade),
  colorWarningBorder,
  colorWarningBorderRgb: toRgb(colorWarningBorder),
  colorWarningBackground,
  colorWarningBackgroundRgb: toRgb(colorWarningBackground),

  colorDangerShade,
  colorDangerShadeRgb: toRgb(colorDangerShade),
  colorDangerBorder,
  colorDangerBorderRgb: toRgb(colorDangerBorder),
  colorDangerBackground,
  colorDangerBackgroundRgb: toRgb(colorDangerBackground),

  // Special colors
  colorSubduedShade,
  colorSubduedShadeRgb: toRgb(colorSubduedShade),

  // Neutral colors
  colorEmptyShade,
  colorEmptyShadeRgb: toRgb(colorEmptyShade),
  colorLightShade,
  colorLightShadeRgb: toRgb(colorLightShade),
  colorMediumShade,
  colorMediumShadeRgb: toRgb(colorMediumShade),
  colorDarkShade,
  colorDarkShadeRgb: toRgb(colorDarkShade),
  colorDarkerShade,
  colorDarkerShadeRgb: toRgb(colorDarkerShade),
  colorFullShade,
  colorFullShadeRgb: toRgb(colorFullShade),

  // Text color
  colorText: colorDarkerShade,
  colorTextRgb: toRgb(colorDarkerShade),
  colorLabel: colorDarkerShade,
  colorLabelRgb: toRgb(colorDarkerShade),

  // Border color
  colorBorderMedium: colorMediumShade,
  colorBorderMediumRgb: toRgb(colorMediumShade),
  colorBorderLight: colorBorderLightShade,
  colorBorderLightRgb: toRgb(colorBorderLightShade),

  // Categorical colors
  colorIndigoBackground,
  colorIndigoText,
  colorEmeraldBackground,
  colorEmeraldText,
  colorAmberBackground,
  colorAmberText,
  colorPinkBackground,
  colorPinkText,
  colorSkyBackground,
  colorSkyText,
  colorOrangeBackground,
  colorOrangeText,
  colorSlateBackground,
  colorSlateText,
  colorTealBackground,
  colorTealText,
  colorLimeBackground,
  colorLimeText,
  colorPurpleBackground,
  colorPurpleText,
  colorFuchsiaBackground,
  colorFuchsiaText,
  colorRedBackground,
  colorRedText
};

export const DARK_THEME: Theme = {
  // Special colors
  colorSubduedShade,
  colorSubduedShadeRgb: toRgb(colorSubduedShade),

  // Neutral colors (inverted)
  colorEmptyShade: colorFullShade,
  colorEmptyShadeRgb: toRgb(colorFullShade),
  colorLightShade: colorDarkerShade,
  colorLightShadeRgb: toRgb(colorDarkerShade),
  colorMediumShade: colorDarkShade,
  colorMediumShadeRgb: toRgb(colorDarkShade),
  colorDarkShade: colorMediumShade,
  colorDarkShadeRgb: toRgb(colorMediumShade),
  colorDarkerShade: colorLightShade,
  colorDarkerShadeRgb: toRgb(colorLightShade),
  colorFullShade: colorEmptyShade,
  colorFullShadeRgb: toRgb(colorEmptyShade),

  // Text color
  colorText: colorLightShade,
  colorLabel: colorLightShade,

  // Border color
  colorBorderLight: "#323338"
};

export const toStyle = (theme: Theme) => {
  const vars = {
    // Font
    "--vui-font-family": theme.fontFamily,
    "--vui-font-family-monospace": theme.fontFamilyMonospace,

    // Semantic colors
    "--vui-color-accent-shade": theme.colorAccentShade,
    "--vui-color-accent-shade-rgb": theme.colorAccentShadeRgb,
    "--vui-color-accent-border": theme.colorAccentBorder,
    "--vui-color-accent-border-rgb": theme.colorAccentBorderRgb,
    "--vui-color-accent-background": theme.colorAccentBackground,
    "--vui-color-accent-background-rgb": theme.colorAccentBackgroundRgb,

    "--vui-color-primary-shade": theme.colorPrimaryShade,
    "--vui-color-primary-shade-rgb": theme.colorPrimaryShadeRgb,
    "--vui-color-primary-border": theme.colorPrimaryBorder,
    "--vui-color-primary-border-rgb": theme.colorPrimaryBorderRgb,
    "--vui-color-primary-background": theme.colorPrimaryBackground,
    "--vui-color-primary-background-rgb": theme.colorPrimaryBackgroundRgb,

    "--vui-color-success-shade": theme.colorSuccessShade,
    "--vui-color-success-shade-rgb": theme.colorSuccessShadeRgb,
    "--vui-color-success-border": theme.colorSuccessBorder,
    "--vui-color-success-border-rgb": theme.colorSuccessBorderRgb,
    "--vui-color-success-background": theme.colorSuccessBackground,
    "--vui-color-success-background-rgb": theme.colorSuccessBackgroundRgb,

    "--vui-color-warning-shade": theme.colorWarningShade,
    "--vui-color-warning-shade-rgb": theme.colorWarningShadeRgb,
    "--vui-color-warning-border": theme.colorWarningBorder,
    "--vui-color-warning-border-rgb": theme.colorWarningBorderRgb,
    "--vui-color-warning-background": theme.colorWarningBackground,
    "--vui-color-warning-background-rgb": theme.colorWarningBackgroundRgb,

    "--vui-color-danger-shade": theme.colorDangerShade,
    "--vui-color-danger-shade-rgb": theme.colorDangerShadeRgb,
    "--vui-color-danger-border": theme.colorDangerBorder,
    "--vui-color-danger-border-rgb": theme.colorDangerBorderRgb,
    "--vui-color-danger-background": theme.colorDangerBackground,
    "--vui-color-danger-background-rgb": theme.colorDangerBackgroundRgb,

    // Special colors
    "--vui-color-subdued-shade": theme.colorSubduedShade,
    "--vui-color-subdued-shade-rgb": theme.colorSubduedShadeRgb,

    // Neutral colors
    "--vui-color-empty-shade": theme.colorEmptyShade,
    "--vui-color-empty-shade-rgb": theme.colorEmptyShadeRgb,
    "--vui-color-light-shade": theme.colorLightShade,
    "--vui-color-light-shade-rgb": theme.colorLightShadeRgb,
    "--vui-color-medium-shade": theme.colorMediumShade,
    "--vui-color-medium-shade-rgb": theme.colorMediumShadeRgb,
    "--vui-color-dark-shade": theme.colorDarkShade,
    "--vui-color-dark-shade-rgb": theme.colorDarkShadeRgb,
    "--vui-color-darker-shade": theme.colorDarkerShade,
    "--vui-color-darker-shade-rgb": theme.colorDarkerShadeRgb,
    "--vui-color-full-shade": theme.colorFullShade,
    "--vui-color-full-shade-rgb": theme.colorFullShadeRgb,

    // Text colors
    "--vui-color-text": theme.colorText,
    "--vui-color-text-rgb": theme.colorTextRgb,
    "--vui-color-label": theme.colorLabel,
    "--vui-color-label-rgb": theme.colorLabelRgb,

    // Border colors
    "--vui-color-border-medium": theme.colorBorderMedium,
    "--vui-color-border-medium-rgb": theme.colorBorderMediumRgb,
    "--vui-color-border-light": theme.colorBorderLight,
    "--vui-color-border-light-rgb": theme.colorBorderLightRgb,

    // Semantic colors mapped to categorical.
    "--vui-color-accent-text": theme.colorAccentShade,
    "--vui-color-primary-text": theme.colorPrimaryShade,
    "--vui-color-success-text": theme.colorSuccessShade,
    "--vui-color-warning-text": theme.colorWarningShade,
    "--vui-color-danger-text": theme.colorDangerShade,

    // Categorical colors
    "--vui-color-indigo-background": theme.colorIndigoBackground,
    "--vui-color-indigo-text": theme.colorIndigoText,
    "--vui-color-emerald-background": theme.colorEmeraldBackground,
    "--vui-color-emerald-text": theme.colorEmeraldText,
    "--vui-color-amber-background": theme.colorAmberBackground,
    "--vui-color-amber-text": theme.colorAmberText,
    "--vui-color-pink-background": theme.colorPinkBackground,
    "--vui-color-pink-text": theme.colorPinkText,
    "--vui-color-sky-background": theme.colorSkyBackground,
    "--vui-color-sky-text": theme.colorSkyText,
    "--vui-color-orange-background": theme.colorOrangeBackground,
    "--vui-color-orange-text": theme.colorOrangeText,
    "--vui-color-slate-background": theme.colorSlateBackground,
    "--vui-color-slate-text": theme.colorSlateText,
    "--vui-color-teal-background": theme.colorTealBackground,
    "--vui-color-teal-text": theme.colorTealText,
    "--vui-color-lime-background": theme.colorLimeBackground,
    "--vui-color-lime-text": theme.colorLimeText,
    "--vui-color-purple-background": theme.colorPurpleBackground,
    "--vui-color-purple-text": theme.colorPurpleText,
    "--vui-color-fuchsia-background": theme.colorFuchsiaBackground,
    "--vui-color-fuchsia-text": theme.colorFuchsiaText,
    "--vui-color-red-background": theme.colorRedBackground,
    "--vui-color-red-text": theme.colorRedText,

    // Chart colors
    "--vui-chart-1": theme.colorChart1,
    "--vui-chart-2": theme.colorChart2,
    "--vui-chart-3": theme.colorChart3,
    "--vui-chart-4": theme.colorChart4,
    "--vui-chart-5": theme.colorChart5,
    "--vui-chart-6": theme.colorChart6,
    "--vui-chart-7": theme.colorChart7,
    "--vui-chart-8": theme.colorChart8
  };

  // Remove undefined values.
  return Object.fromEntries(Object.entries(vars).filter(([_, v]) => v !== undefined)) as Record<string, string>;
};
