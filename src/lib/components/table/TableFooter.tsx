import classNames from "classnames";
import { VuiTableCell } from "./TableCell";
import { VuiTableSummaryCells } from "./TableSummaryCells";
import { Column, Row, TableFooterRow } from "./types";

type Props<T> = {
  rows: TableFooterRow[];
  columns: Column<T>[];
  hasSelectColumn: boolean;
  hasActionsColumn: boolean;
  isFirstColumnSticky: boolean;
};

export const VuiTableFooter = <T extends Row>({
  rows,
  columns,
  hasSelectColumn,
  hasActionsColumn,
  isFirstColumnSticky
}: Props<T>) => {
  const [firstColumn] = columns;

  return (
    <tfoot>
      {rows.map(({ id, cells, testId }) => (
        <tr key={id} className="vuiTableSummaryRow" data-testid={testId}>
          <td
            colSpan={hasSelectColumn ? 2 : 1}
            className={classNames({
              "vuiTableCell--sticky": isFirstColumnSticky,
              "vuiTableCell--alignRight": firstColumn.align === "right"
            })}
          >
            <VuiTableCell>{cells[firstColumn.name]}</VuiTableCell>
          </td>

          <VuiTableSummaryCells columns={columns} cells={cells} hasActionsColumn={hasActionsColumn} />
        </tr>
      ))}
    </tfoot>
  );
};
