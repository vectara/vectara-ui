import { VuiFlexContainer } from "../../../lib";
import { Subsection } from "../../components/Subsection";
import { Swatch } from "./Swatch";

// Foreground colors for body copy and form labels.
const textSwatches = [
  { name: "Text", cssVariable: "--vui-color-text", value: "#1a1c1f" },
  { name: "Label", cssVariable: "--vui-color-label", value: "#1a1c1f" }
];

// Border colors for dividers, inputs, and surfaces.
const borderSwatches = [
  { name: "Border medium", cssVariable: "--vui-color-border-medium", value: "#cdcfd4" },
  { name: "Border light", cssVariable: "--vui-color-border-light", value: "#e4e6eb" }
];

export const TextAndBorderColors = () => {
  return (
    <>
      <Subsection title="Text">
        <VuiFlexContainer spacing="l" wrap>
          {textSwatches.map((swatch) => (
            <Swatch key={swatch.cssVariable} {...swatch} />
          ))}
        </VuiFlexContainer>
      </Subsection>

      <Subsection title="Border">
        <VuiFlexContainer spacing="l" wrap>
          {borderSwatches.map((swatch) => (
            <Swatch key={swatch.cssVariable} {...swatch} />
          ))}
        </VuiFlexContainer>
      </Subsection>
    </>
  );
};
