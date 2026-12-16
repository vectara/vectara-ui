import classNames from "classnames";
import { VuiTableSummaryCells } from "./TableSummaryCells";
import { Column, Row, TableGroup } from "./types";

type Props<T> = {
  group: TableGroup<T>;
  columns: Column<T>[];
  columnCount: number;
  hasSelectColumn: boolean;
  hasActionsColumn: boolean;
  isFirstColumnSticky: boolean;
};

export const VuiTableGroupHeading = <T extends Row>({
  group: { heading, cells },
  columns,
  columnCount,
  hasSelectColumn,
  hasActionsColumn,
  isFirstColumnSticky
}: Props<T>) => {
  const firstCellColSpan = hasSelectColumn ? 2 : 1;

  return (
    <tr className="vuiTableRow--inert vuiTableSummaryRow vuiTableGroupHeading">
      <th
        scope="rowgroup"
        colSpan={cells ? firstCellColSpan : columnCount}
        className={classNames({ "vuiTableCell--sticky": isFirstColumnSticky && cells })}
      >
        <div className={classNames({ vuiTableGroupHeading__spanningContent: !cells })}>{heading}</div>
      </th>

      {cells && <VuiTableSummaryCells columns={columns} cells={cells} hasActionsColumn={hasActionsColumn} />}
    </tr>
  );
};
