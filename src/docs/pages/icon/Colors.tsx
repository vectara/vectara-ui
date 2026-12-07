import { CheckIcon, HandIcon, InfoIcon, StarIcon, TriangleAlertIcon, WandSparklesIcon } from "lucide-react";
import { ICON_COLOR, VuiFlexContainer, VuiFlexItem, VuiIcon, VuiText } from "../../../lib";
import { Subsection } from "../../components/Subsection";

export const Colors = () => {
  return (
    <>
      <Subsection title="Default style">
        <VuiFlexContainer>
          {ICON_COLOR.map((color) => (
            <VuiFlexItem grow={false} key={color}>
              <VuiText>
                <p>Color {color}</p>
              </VuiText>

              <VuiIcon color={color} size="m">
                <StarIcon />
              </VuiIcon>
            </VuiFlexItem>
          ))}
        </VuiFlexContainer>
      </Subsection>

      <Subsection title="Enclosed style">
        <VuiFlexContainer>
          {ICON_COLOR.map((color) => (
            <VuiFlexItem grow={false} key={color}>
              <VuiText>
                <p>Color {color}</p>
              </VuiText>

              <div>
                <VuiIcon color={color} size="m" type="enclosed">
                  <StarIcon />
                </VuiIcon>
              </div>
            </VuiFlexItem>
          ))}
        </VuiFlexContainer>
      </Subsection>

      <Subsection title="Token style">
        <VuiFlexContainer>
          {ICON_COLOR.map((color) => (
            <VuiFlexItem grow={false} key={color}>
              <VuiText>
                <p>Color {color}</p>
              </VuiText>

              <div>
                <VuiIcon color={color} size="s" type="token">
                  <StarIcon />
                </VuiIcon>
              </div>
            </VuiFlexItem>
          ))}
        </VuiFlexContainer>
      </Subsection>

      <Subsection title="Common tokens">
        <VuiFlexContainer>
          <VuiFlexItem grow={false}>
            <VuiIcon color="danger" size="s" type="token">
              <HandIcon />
            </VuiIcon>
          </VuiFlexItem>

          <VuiFlexItem grow={false}>
            <VuiIcon color="warning" size="s" type="token">
              <TriangleAlertIcon />
            </VuiIcon>
          </VuiFlexItem>

          <VuiFlexItem grow={false}>
            <VuiIcon color="success" size="s" type="token">
              <CheckIcon />
            </VuiIcon>
          </VuiFlexItem>

          <VuiFlexItem grow={false}>
            <VuiIcon color="primary" size="s" type="token">
              <InfoIcon />
            </VuiIcon>
          </VuiFlexItem>

          <VuiFlexItem grow={false}>
            <VuiIcon color="accent" size="s" type="token">
              <WandSparklesIcon />
            </VuiIcon>
          </VuiFlexItem>
        </VuiFlexContainer>
      </Subsection>
    </>
  );
};
