import { VuiFlexContainer } from "../../../lib";
import { Subsection } from "../../components/Subsection";
import { Swatch } from "./Swatch";

// Each semantic family has three shades: a base "shade", a 50%-opacity "light shade",
// and a tinted "lighter shade" suitable for backgrounds.
const families = [
  {
    name: "Accent",
    swatches: [
      { name: "Shade", cssVariable: "--vui-color-accent-shade", value: "#7844cc" },
      { name: "Border", cssVariable: "--vui-color-accent-border", value: "50% opacity" },
      { name: "Background", cssVariable: "--vui-color-accent-background", value: "#eae3fe" }
    ]
  },
  {
    name: "Primary",
    swatches: [
      { name: "Shade", cssVariable: "--vui-color-primary-shade", value: "#0b54ec" },
      { name: "Border", cssVariable: "--vui-color-primary-border", value: "50% opacity" },
      { name: "Background", cssVariable: "--vui-color-primary-background", value: "#dce8ff" }
    ]
  },
  {
    name: "Success",
    swatches: [
      { name: "Shade", cssVariable: "--vui-color-success-shade", value: "#297102" },
      { name: "Border", cssVariable: "--vui-color-success-border", value: "50% opacity" },
      { name: "Background", cssVariable: "--vui-color-success-background", value: "#d6f1ce" }
    ]
  },
  {
    name: "Warning",
    swatches: [
      { name: "Shade", cssVariable: "--vui-color-warning-shade", value: "#875901" },
      { name: "Border", cssVariable: "--vui-color-warning-border", value: "50% opacity" },
      { name: "Background", cssVariable: "--vui-color-warning-background", value: "#ffe3c0" }
    ]
  },
  {
    name: "Danger",
    swatches: [
      { name: "Shade", cssVariable: "--vui-color-danger-shade", value: "#c31a20" },
      { name: "Border", cssVariable: "--vui-color-danger-border", value: "50% opacity" },
      { name: "Background", cssVariable: "--vui-color-danger-background", value: "#ffe0dc" }
    ]
  }
];

export const SemanticColors = () => {
  return (
    <>
      {families.map((family) => (
        <Subsection key={family.name} title={family.name}>
          <VuiFlexContainer spacing="l" wrap>
            {family.swatches.map((swatch) => (
              <Swatch key={swatch.cssVariable} {...swatch} />
            ))}
          </VuiFlexContainer>
        </Subsection>
      ))}
    </>
  );
};
