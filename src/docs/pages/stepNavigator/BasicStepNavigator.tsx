import { useState } from "react";
import { EyeIcon, LinkIcon, LockIcon, MessageCircleIcon, PencilIcon, WandSparklesIcon } from "lucide-react";
import { VuiSpacer, VuiStepNavigator, VuiToggle, StepNavigatorSteps } from "../../../lib";

const steps: StepNavigatorSteps = [
  { id: "branding", title: "Branding", icon: <PencilIcon />, isComplete: true },
  { id: "welcome", title: "Welcome", icon: <MessageCircleIcon />, isComplete: true },
  { id: "prompts", title: "Suggested prompts", icon: <WandSparklesIcon />, hasErrors: true },
  { id: "events", title: "Event visibility", icon: <EyeIcon /> },
  { id: "access", title: "Access & SSO", icon: <LockIcon /> },
  { id: "url", title: "Public URL", icon: <LinkIcon /> }
];

export const BasicStepNavigator = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [isMediumSize, setIsMediumSize] = useState(false);

  return (
    <>
      <VuiToggle label="Medium size" checked={isMediumSize} onChange={() => setIsMediumSize(!isMediumSize)} />

      <VuiSpacer size="m" />

      <VuiStepNavigator
        steps={steps}
        activeStep={activeStep}
        size={isMediumSize ? "m" : "l"}
        onStepChange={(index) => setActiveStep(index)}
      />
    </>
  );
};
