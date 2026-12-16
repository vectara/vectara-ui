import { EarthIcon } from "lucide-react";
import {
  VuiButtonPrimary,
  VuiCard,
  VuiFlexContainer,
  VuiFlexItem,
  VuiIcon,
  VuiSelect,
  VuiSpacer,
  VuiText,
  VuiTitle
} from "../../../lib";
import { useState } from "react";

const paddingOptions = [
  { text: "Extra extra small", value: "xxs" },
  { text: "Extra small", value: "xs" },
  { text: "Small", value: "s" },
  { text: "Medium", value: "m" },
  { text: "Large", value: "l" }
];

export const Expandable = () => {
  const [padding, setPadding] = useState<"xxs" | "xs" | "s" | "m" | "l">("xs");
  const [isExpanded1, setIsExpanded1] = useState(false);
  const [isExpanded2, setIsExpanded2] = useState(true);
  const [isExpanded3, setIsExpanded3] = useState(false);

  return (
    <>
      <VuiText>
        <p>Cards can act as expandable containers with controlled expand/collapse functionality.</p>
      </VuiText>

      <VuiSpacer size="s" />

      <VuiSelect
        id="paddingOptions"
        options={paddingOptions}
        value={padding}
        onChange={(event) => setPadding(event.target.value as "xxs" | "xs" | "s" | "m" | "l")}
      />

      <VuiSpacer size="m" />

      <VuiFlexContainer direction="column" spacing="m">
        <VuiFlexItem>
          <VuiCard
            padding={padding}
            isExpanded={isExpanded1}
            onToggleExpansion={() => setIsExpanded1(!isExpanded1)}
            header={
              <VuiFlexContainer alignItems="center" spacing="s">
                <VuiFlexItem grow={false}>
                  <VuiIcon color="neutral" size="s">
                    <EarthIcon />
                  </VuiIcon>
                </VuiFlexItem>
                <VuiFlexItem grow={1}>
                  <VuiTitle size="xs">
                    <h4>Explore Alpha Centauri</h4>
                  </VuiTitle>
                </VuiFlexItem>
              </VuiFlexContainer>
            }
            body={
              <>
                <VuiText>
                  <p>
                    Alpha Centauri is the closest star system and closest planetary system to Earth's Solar System at
                    4.37 light-years from the Sun. The name is Latinized from α Centauri, and abbreviated Alpha Cen or α
                    Cen.
                  </p>
                </VuiText>
                <VuiSpacer size="s" />
                <VuiText>
                  <p>
                    It is a triple star system, consisting of the three stars: α Centauri A (officially Rigil
                    Kentaurus), α Centauri B (officially Toliman), and the closest star α Centauri C (officially Proxima
                    Centauri).
                  </p>
                </VuiText>
                <VuiSpacer size="m" />
                <VuiButtonPrimary color="success">Learn More</VuiButtonPrimary>
              </>
            }
          />
        </VuiFlexItem>

        <VuiFlexItem>
          <VuiCard
            padding={padding}
            isExpanded={isExpanded2}
            onToggleExpansion={() => setIsExpanded2(!isExpanded2)}
            header={
              <VuiFlexContainer alignItems="center" spacing="s">
                <VuiFlexItem grow={false}>
                  <VuiIcon color="neutral" size="m">
                    <EarthIcon />
                  </VuiIcon>
                </VuiFlexItem>
                <VuiFlexItem grow={1}>
                  <VuiTitle size="s">
                    <h4>Journey to Proxima b (Initially Expanded)</h4>
                  </VuiTitle>
                </VuiFlexItem>
              </VuiFlexContainer>
            }
            body={
              <>
                <VuiText>
                  <p>
                    Proxima Centauri b is a terrestrial exoplanet orbiting in the habitable zone of the red dwarf star
                    Proxima Centauri, the closest star to the Sun and part of the Alpha Centauri system.
                  </p>
                </VuiText>
                <VuiSpacer size="s" />
                <VuiText>
                  <p>
                    It is located approximately 4.2 light-years from Earth in the constellation Centaurus, making it the
                    closest known exoplanet to the Solar System.
                  </p>
                </VuiText>
              </>
            }
          />
        </VuiFlexItem>

        <VuiFlexItem>
          <VuiCard
            padding={padding}
            isExpanded={isExpanded3}
            onToggleExpansion={() => setIsExpanded3(!isExpanded3)}
            header={
              <VuiTitle size="s">
                <h4>Simple Text Header</h4>
              </VuiTitle>
            }
            body={
              <VuiText>
                <p>
                  This expandable card demonstrates a simpler header without icons. The expandable functionality works
                  with any content you provide as the header and body props. The parent component maintains full control
                  over the expanded/collapsed state through the isExpanded and onToggleExpansion props.
                </p>
              </VuiText>
            }
          />
        </VuiFlexItem>
      </VuiFlexContainer>
    </>
  );
};
