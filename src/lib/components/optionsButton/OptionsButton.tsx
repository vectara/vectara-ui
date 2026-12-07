import { ChevronDownIcon } from "lucide-react";
import { Props as ButtonPrimaryProps, VuiButtonPrimary } from "../button/ButtonPrimary";
import { VuiFlexContainer } from "../flex/FlexContainer";
import { VuiFlexItem } from "../flex/FlexItem";
import { Props as OptionsListProps, VuiOptionsList } from "../optionsList/OptionsList";
import { VuiIcon } from "../icon/Icon";
import { Props as PopoverProps, VuiPopover } from "../popover/Popover";
import { VuiButtonSecondary } from "../button/ButtonSecondary";

export type Props = Pick<PopoverProps, "isOpen" | "setIsOpen" | "onClickButton"> &
  Pick<OptionsListProps<any>, "options" | "onSelectOption"> &
  Pick<
    ButtonPrimaryProps,
    "children" | "icon" | "color" | "size" | "className" | "fullWidth" | "onClick" | "href" | "track"
  > & {
    type?: "primary" | "secondary";
    "data-testid"?: string;
  };

export const VuiOptionsButton = ({
  type = "primary",
  isOpen,
  setIsOpen,
  onClickButton,
  children,
  icon,
  color,
  size,
  className,
  fullWidth,
  onSelectOption,
  options,
  "data-testid": testId,
  ...rest
}: Props) => {
  const Button = type === "primary" ? VuiButtonPrimary : VuiButtonSecondary;

  return (
    <VuiFlexContainer spacing="none" alignItems="center" className={className}>
      <VuiFlexItem grow={false}>
        <Button
          icon={icon}
          color={color}
          size={size}
          className="vuiOptionsButtonLeft"
          fullWidth={fullWidth}
          data-testid={testId}
          {...rest}
        >
          {children}
        </Button>
      </VuiFlexItem>

      <VuiFlexItem grow={false}>
        <VuiPopover
          isOpen={isOpen}
          setIsOpen={() => setIsOpen(!isOpen)}
          onClickButton={onClickButton}
          button={
            <Button
              color={color}
              size={size}
              className={`vuiOptionsButtonRight vuiOptionsButtonRight--${color}`}
              data-testid={`${testId}-options`}
              isSelected={isOpen}
              icon={
                <VuiIcon>
                  <ChevronDownIcon />
                </VuiIcon>
              }
            />
          }
        >
          <VuiOptionsList onSelectOption={onSelectOption} options={options} />
        </VuiPopover>
      </VuiFlexItem>
    </VuiFlexContainer>
  );
};
