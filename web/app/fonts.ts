import localFont from "next/font/local";

export const segoeDisplay = localFont({
  variable: "--font-segoe-display",
  display: "swap",
  src: [
    { path: "../Fonts/segoe-ui-variable-static-display/SegoeUIVariableStaticDisplayLight.ttf", weight: "300", style: "normal" },
    { path: "../Fonts/segoe-ui-variable-static-display/SegoeUIVariableStaticDisplaySemilight.ttf", weight: "350", style: "normal" },
    { path: "../Fonts/segoe-ui-variable-static-display/SegoeUIVariableStaticDisplay.ttf", weight: "400", style: "normal" },
    { path: "../Fonts/segoe-ui-variable-static-display/SegoeUIVariableStaticDisplaySemibold.ttf", weight: "600", style: "normal" },
    { path: "../Fonts/segoe-ui-variable-static-display/SegoeUIVariableStaticDisplayBold.ttf", weight: "700", style: "normal" },
  ],
});

export const segoeText = localFont({
  variable: "--font-segoe-text",
  display: "swap",
  src: [
    { path: "../Fonts/segoe-ui-variable-static-display/SegoeUIVariableStaticTextLight.ttf", weight: "300", style: "normal" },
    { path: "../Fonts/segoe-ui-variable-static-display/SegoeUIVariableStaticTextSemilight.ttf", weight: "350", style: "normal" },
    { path: "../Fonts/segoe-ui-variable-static-display/SegoeUIVariableStaticText.ttf", weight: "400", style: "normal" },
    { path: "../Fonts/segoe-ui-variable-static-display/SegoeUIVariableStaticTextSemibold.ttf", weight: "600", style: "normal" },
    { path: "../Fonts/segoe-ui-variable-static-display/SegoeUIVariableStaticTextBold.ttf", weight: "700", style: "normal" },
  ],
});

export const segoeSmall = localFont({
  variable: "--font-segoe-small",
  display: "swap",
  src: [
    { path: "../Fonts/segoe-ui-variable-static-display/SegoeUIVariableStaticSmallLight.ttf", weight: "300", style: "normal" },
    { path: "../Fonts/segoe-ui-variable-static-display/SegoeUIVariableStaticSmallSemilight.ttf", weight: "350", style: "normal" },
    { path: "../Fonts/segoe-ui-variable-static-display/SegoeUIVariableStaticSmall.ttf", weight: "400", style: "normal" },
    { path: "../Fonts/segoe-ui-variable-static-display/SegoeUIVariableStaticSmallSemibold.ttf", weight: "600", style: "normal" },
    { path: "../Fonts/segoe-ui-variable-static-display/SegoeUIVariableStaticSmallBold.ttf", weight: "700", style: "normal" },
  ],
});
