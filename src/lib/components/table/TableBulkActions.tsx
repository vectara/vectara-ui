import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";
import { VuiOptionsList } from "../optionsList/OptionsList";
import { VuiPopover } from "../popover/Popover";
import { VuiIcon } from "../icon/Icon";
import { VuiButtonSecondary } from "../button/ButtonSecondary";
import { Action } from "./TableRowActions";
import { Row } from "./types";
import { VuiTextColor } from "../typography/TextColor";
import { VuiText } from "../typography/Text";

export type Props<T> = {
  selectedRows: any;
  actions: Action<T>[];
};

export const VuiTableBulkActions = <T extends Row>({ selectedRows, actions }: Props<T>) => {
  const [isOpen, setIsOpen] = useState(false);

  let content;

  if (actions.length === 1) {
    content = (
      <VuiButtonSecondary
        color={actions[0].color ?? "neutral"}
        size="m"
        data-testid={actions[0].testId}
        onClick={() => actions[0].onClick && actions[0].onClick(selectedRows)}
        icon={actions[0].icon}
      >
        {`${actions[0].label} (${selectedRows.length})`}
      </VuiButtonSecondary>
    );
  } else {
    content = (
      <VuiPopover
        isOpen={isOpen}
        setIsOpen={() => setIsOpen(!isOpen)}
        button={
          <VuiButtonSecondary
            color="primary"
            size="m"
            data-testid="bulkActionsMenuButton"
            icon={
              <VuiIcon>
                <ChevronDownIcon />
              </VuiIcon>
            }
          >
            {selectedRows.length} selected
          </VuiButtonSecondary>
        }
      >
        {actions.length === 0 ? (
          <div className="vuiTableBulkActions__noActions">
            <VuiText>
              <p>
                <VuiTextColor color="subdued">No actions available.</VuiTextColor>
              </p>
            </VuiText>
          </div>
        ) : (
          <VuiOptionsList
            onSelectOption={() => {
              setIsOpen(false);
            }}
            options={actions.map(({ href, ...action }) => ({
              ...action,
              href: href?.(selectedRows),
              value: selectedRows
            }))}
            size="m"
          />
        )}
      </VuiPopover>
    );
  }

  return content;
};
