import React, { UIEvent, useState } from "react";
import classNames from "classnames";
import { BiChevronDown, BiChevronRight } from "react-icons/bi";
import { TextInputProps, VuiCheckbox, VuiTextInput } from "../form";
import { VuiSpacer } from "../spacer/Spacer";
import { Props as TableRowActionsProps, VuiTableRowActions } from "./TableRowActions";
import { VuiTableCell } from "./TableCell";
import { VuiTableHeaderCell } from "./TableHeaderCell";
import { Pagination, VuiPagination } from "../pagination/Pagination";
import { Pager, VuiTablePager } from "./TablePager";
import { VuiFlexContainer } from "../flex/FlexContainer";
import { VuiFlexItem } from "../flex/FlexItem";
import { VuiText } from "../typography/Text";
import { Props as TableBulkActionProps, VuiTableBulkActions } from "./TableBulkActions";
import { VuiSpinner } from "../spinner/Spinner";
import { VuiTableContent } from "./TableContent";
import { VuiButtonSecondary } from "../button/ButtonSecondary";
import { VuiIconButton } from "../button/IconButton";
import { VuiTableFooter } from "./TableFooter";
import { VuiTableGroupHeading } from "./TableGroupHeading";
import { isRowClick } from "./isRowClick";
import { Column, OnSort, Row, TableFooterRow, TableGroup } from "./types";
import { VuiIcon } from "../icon/Icon";
import { testIdify } from "../../utils";

const verticalAlignToClass = {
  top: "vuiTable--verticalAlignTop",
  middle: "vuiTable--verticalAlignMiddle",
  bottom: "vuiTable--verticalAlignBottom"
} as const;

// Type guard to determine type of pagination.
const isComplexPagination = (pagination: Pagination | Pager): pagination is Pagination => {
  return (pagination as Pagination).onSelectPage !== undefined;
};

type Props<T> = BaseProps<T> & RowsProps<T> & DisplayProps<T>;

type BaseProps<T> = {
  isLoading?: boolean;
  idField: keyof T | ((row: T) => string);
  rowDecorator?: (row: T) => React.HTMLAttributes<HTMLTableRowElement>;
  // Called when the user clicks a row, but not something interactive within it. Keyboards can't reach this, so the row
  // also needs a link or button that does the same thing.
  onRowClick?: (row: T) => void;
  columns: Column<T>[];
  // Rows beneath the body, such as totals. They're hidden when the body shows a loading, empty, or error state.
  footerRows?: TableFooterRow[];
  actions?: TableRowActionsProps<T>["actions"];
  actionsTestIdProvider?: (row: T) => string;
  reloadTestId?: string;
  pagination?: Pagination | Pager;
  selection?: Selection<T>;
  search?: Search;
  activeRowId?: string;
  customControls?: React.ReactNode;
  statusIndicator?: React.ReactNode;
  onSort?: OnSort;
  onReload?: () => void;
  content?: React.ReactNode;
  className?: string;
  fluid?: boolean;
  isDisabled?: boolean;
  bodyStyle?: BodyStyle;
  isHeaderSticky?: boolean;
  isHeaderVisible?: boolean;
  // Keeps the first column in place while the table scrolls sideways. It has no effect on tiles or on the responsive
  // layout, because neither has columns. Set isResponsive to false to scroll in narrow containers, too.
  isFirstColumnSticky?: boolean;
  isResponsive?: boolean;
  collapsedContent?: (row: T) => React.ReactNode;
  defaultSortColumn?: string;
  defaultSortDirection?: "asc" | "desc";
};

// Row IDs must be unique across all of the groups.
type RowsProps<T> = { rows: T[]; groups?: undefined } | { rows?: undefined; groups: TableGroup<T>[] };

// Renders only a tile's content. The table adds the row's checkbox, actions, and expand toggle.
type TileRenderer<T> = (row: T) => React.ReactNode;

type DisplayProps<T> =
  // In table mode, the tile renderer replaces the columns when the responsive layout is in effect.
  { displayMode?: "table"; tileRenderer?: TileRenderer<T> } | { displayMode: "tiles"; tileRenderer: TileRenderer<T> };

type BodyStyle = {
  verticalAlign?: "top" | "middle" | "bottom";
};

type Selection<T> = {
  bulkActions?: TableBulkActionProps<T[]>["actions"];
  isRowSelectable?: (row: T) => boolean;
  onSelectRow?: (selectedRows: T[]) => void;
  selectedRows?: T[];
};

type Search = TextInputProps;

const extractId = <T extends Row>(row: T, idField: Props<T>["idField"]) => {
  return typeof idField === "function" ? idField(row) : row[idField];
};

// https://github.com/typescript-eslint/typescript-eslint/issues/4062
// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-constraint
export const VuiTable = <T extends Row>({
  isLoading,
  idField,
  rowDecorator,
  onRowClick,
  columns,
  rows: ungroupedRows,
  groups,
  footerRows,
  actions,
  actionsTestIdProvider,
  reloadTestId,
  pagination,
  selection,
  search,
  activeRowId,
  customControls,
  statusIndicator,
  onSort,
  onReload,
  content,
  className,
  fluid,
  isDisabled = false,
  bodyStyle,
  isHeaderSticky,
  isHeaderVisible = true,
  isFirstColumnSticky = false,
  isResponsive = true,
  collapsedContent,
  defaultSortColumn,
  defaultSortDirection,
  displayMode = "table",
  tileRenderer,
  ...rest
}: Props<T>) => {
  const [rowBeingActedUpon, setRowBeingActedUpon] = useState<T | undefined>(undefined);
  const [sortColumn, setSortColumn] = useState<string | null>(defaultSortColumn ?? null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc" | "none">(defaultSortDirection ?? "none");
  const [expandedRowIds, setExpandedRowIds] = useState<Set<string>>(new Set());
  const [isScrolledSideways, setIsScrolledSideways] = useState(false);

  const { bulkActions, isRowSelectable, onSelectRow, selectedRows } = selection || {};
  const { value: searchValue } = search || {};

  const handleSort = (columnName: string, direction: "asc" | "desc" | "none") => {
    if (direction === "none") {
      setSortColumn(null);
      setSortDirection("none");
    } else {
      setSortColumn(columnName);
      setSortDirection(direction);
    }
    onSort?.(columnName, direction);
  };

  const rows = groups ? groups.flatMap((group) => group.rows) : ungroupedRows;
  // A group without rows still shows its heading.
  const isEmpty = !isLoading && rows.length === 0 && !groups?.length;
  // The user interacts with the table rows by selecting them or performing actions on them.
  // This is only allowed if there is no “content” (which is an error or similar state that
  // replaces the rows), and if it’s not in a loading state or empty state.
  const isInteractive = Boolean(!content && !isLoading && !isEmpty);

  const selectableRowsCount = isRowSelectable
    ? rows.reduce((count, row) => (isRowSelectable(row) ? count + 1 : count), 0)
    : rows.length;
  const areAnyRowsSelectable = selectableRowsCount > 0;
  const allRowsSelected = areAnyRowsSelectable && selectedRows?.length === selectableRowsCount;
  const selectedIds: Record<string, boolean> =
    selectedRows?.reduce((acc, row) => {
      acc[extractId(row, idField)] = true;
      return acc;
    }, {} as Record<string, boolean>) || {};

  const isTiles = displayMode === "tiles";
  // The tile is also rendered in table mode, so that CSS can swap it in for the columns in narrow containers.
  const hasTile = tileRenderer !== undefined && (isTiles || isResponsive);

  const hasSearch = search !== undefined;
  const hasBulkActions = bulkActions !== undefined;
  const hasExpandableRows = collapsedContent !== undefined;
  const hasSelectColumn = Boolean(onSelectRow);
  const hasActionsColumn = Boolean(actions) || hasExpandableRows;
  const columnCount = columns.length + (hasSelectColumn ? 1 : 0) + (hasActionsColumn ? 1 : 0);
  const hasStickyColumn = isFirstColumnSticky && !isTiles;
  // The checkboxes precede the first column, so they stick with it.
  const stickySelectClasses = classNames({ "vuiTableCell--sticky": hasStickyColumn });
  const getColumnClasses = (column: Column<T>) => {
    const isSticky = hasStickyColumn && column === columns[0];
    return classNames({
      "vuiTableCell--alignRight": column.align === "right",
      "vuiTableCell--sticky": isSticky,
      "vuiTableCell--stickyAfterSelect": isSticky && hasSelectColumn
    });
  };

  const classes = classNames(
    "vuiTable",
    bodyStyle?.verticalAlign && verticalAlignToClass[bodyStyle.verticalAlign],
    {
      "vuiTable--fluid": fluid,
      "vuiTable--responsive": isResponsive && !isTiles,
      "vuiTable--tiles": isTiles,
      "vuiTable--notSelectable": !selection,
      "vuiTable--noActions": !actions,
      "vuiTable--noHeader": !isHeaderVisible,
      "vuiTable--stickyFirstColumn": hasStickyColumn
    },
    className
  );

  const renderRow = (row: T, rowIndex: number) => {
    const rowId = extractId(row, idField);
    const rowAttributes = rowDecorator?.(row) ?? {};
    const { className: rowClassNameAttribute, onClick: onClickAttribute, ...restRowAttributes } = rowAttributes;
    const isExpanded = expandedRowIds.has(rowId);
    const rowClassName = classNames(rowClassNameAttribute, {
      "vuiTableRow-isBeingActedUpon": rowBeingActedUpon === row,
      "vuiTableRow--hasActions": Boolean(actions) || hasExpandableRows,
      "vuiTableRow--isSelectable": Boolean(onSelectRow),
      "vuiTableRow--isClickable": Boolean(onRowClick),
      "vuiTableRow--expanded": isExpanded,
      "vuiTableRow--tile": hasTile,
      "vuiTableRow-isSelected": selectedIds[rowId],
      "vuiTableRow-isActive": activeRowId === rowId
    });

    const onClick = onRowClick
      ? (event: React.MouseEvent<HTMLTableRowElement>) => {
          onClickAttribute?.(event);
          if (isRowClick(event)) onRowClick(row);
        }
      : onClickAttribute;

    const toggleExpand = () => {
      setExpandedRowIds((prev) => {
        const next = new Set(prev);
        if (next.has(rowId)) {
          next.delete(rowId);
        } else {
          next.add(rowId);
        }
        return next;
      });
    };

    return (
      <React.Fragment key={rowId}>
        <tr className={rowClassName} onClick={onClick} {...restRowAttributes}>
          {/* Checkbox column */}
          {onSelectRow && (
            <td className={classNames("vuiTableRowSelect", stickySelectClasses)}>
              <VuiTableCell>
                <VuiCheckbox
                  disabled={isRowSelectable ? !isRowSelectable(row) : undefined}
                  checked={selectedIds[rowId] ?? false}
                  onChange={() => {
                    if (selectedIds[rowId]) {
                      delete selectedIds[rowId];
                    } else {
                      selectedIds[rowId] = true;
                    }

                    const selectedRowIds = Object.keys(selectedIds);
                    // Map selected row IDs to selected rows.
                    const selectedRows = selectedRowIds
                      .map((id) => rows.find((row) => extractId(row, idField) === id))
                      .filter((row): row is T => row !== undefined);
                    onSelectRow(selectedRows);
                  }}
                />
              </VuiTableCell>
            </td>
          )}

          {/* Row info */}
          {!isTiles &&
            columns.map((column) => {
              const { name, render, className, testId, title } = column;
              const cellClasses = classNames("vuiTableRowColumn", className, getColumnClasses(column), {
                "vuiTableCell--truncate": column.truncate
              });

              return (
                <td
                  key={name}
                  className={cellClasses}
                  data-testid={typeof testId === "function" ? testId(row) : testId}
                  title={title?.(row)}
                >
                  <VuiTableCell column={column}>{render ? render(row, rowIndex) : row[column.name]}</VuiTableCell>
                </td>
              );
            })}

          {/* Tile */}
          {hasTile && <td className="vuiTableRowTile">{tileRenderer(row)}</td>}

          {/* Actions column */}
          {hasActionsColumn && (
            <td className="vuiTableRowActions">
              <VuiFlexContainer alignItems="center" justifyContent="end" spacing="xs">
                {actions && (
                  <VuiFlexItem grow={false}>
                    <VuiTableRowActions
                      row={row}
                      actions={actions}
                      onToggle={(isSelected: boolean) => {
                        if (isSelected) {
                          setRowBeingActedUpon(row);
                        } else {
                          setRowBeingActedUpon(undefined);
                        }
                      }}
                      testId={actionsTestIdProvider?.(row) ?? undefined}
                    />
                  </VuiFlexItem>
                )}
                {hasExpandableRows && (
                  <VuiFlexItem grow={false} className="vuiTableRowExpandToggle">
                    <VuiIconButton
                      icon={<VuiIcon>{isExpanded ? <BiChevronDown /> : <BiChevronRight />}</VuiIcon>}
                      size="s"
                      color="neutral"
                      aria-label={isExpanded ? "Collapse row" : "Expand row"}
                      onClick={toggleExpand}
                      data-testid={`expandToggle-${testIdify(rowId)}`}
                    />
                  </VuiFlexItem>
                )}
              </VuiFlexContainer>
            </td>
          )}

          {/* A separate row would take up its own place among the tiles, so expand within the tile. */}
          {hasExpandableRows && isExpanded && isTiles && (
            <td className="vuiTableRowTileExpandedContent">{collapsedContent(row)}</td>
          )}
        </tr>

        {/* Expanded content row */}
        {hasExpandableRows && isExpanded && !isTiles && (
          <tr className="vuiTableRowExpandedContent vuiTableRow--inert">
            <td className="vuiTableRowExpandedContent__cell" colSpan={columnCount}>
              {collapsedContent(row)}
            </td>
          </tr>
        )}
      </React.Fragment>
    );
  };

  // Row indices continue from one group to the next.
  let nextRowIndex = 0;
  const renderGroup = (group: TableGroup<T>) => (
    <tbody key={group.id} data-testid={group.testId}>
      <VuiTableGroupHeading
        group={group}
        columns={columns}
        columnCount={columnCount}
        hasSelectColumn={hasSelectColumn}
        hasActionsColumn={hasActionsColumn}
        isFirstColumnSticky={hasStickyColumn}
      />
      {group.rows.map((row) => renderRow(row, nextRowIndex++))}
    </tbody>
  );

  let tableContent;

  if (content) {
    tableContent = <VuiTableContent colSpan={columnCount}>{content}</VuiTableContent>;
  } else if (isLoading) {
    tableContent = (
      <VuiTableContent colSpan={columnCount}>
        <VuiFlexItem grow={false}>
          <VuiSpinner size="xs" />
        </VuiFlexItem>

        <VuiFlexItem grow={false}>
          <VuiText>
            <p>Loading</p>
          </VuiText>
        </VuiFlexItem>
      </VuiTableContent>
    );
  } else if (searchValue && isEmpty) {
    tableContent = (
      <VuiTableContent colSpan={columnCount}>
        <VuiFlexItem grow={false}>
          <VuiText>
            <p>No matches found</p>
          </VuiText>
        </VuiFlexItem>
      </VuiTableContent>
    );
  } else {
    tableContent = rows.map(renderRow);
  }

  const selectAllCheckboxProps = {
    disabled: !isInteractive || !areAnyRowsSelectable,
    checked: isInteractive ? allRowsSelected : false,
    onChange: () => {
      let newSelectedRows: T[];

      if (allRowsSelected) {
        newSelectedRows = [];
      } else {
        newSelectedRows = rows.reduce((acc, row) => {
          if (isRowSelectable && !isRowSelectable(row)) {
            return acc;
          }
          acc.push(row);
          return acc;
        }, [] as T[]);
      }

      onSelectRow?.(newSelectedRows);
    },
    "data-testid": "selectAllRowsCheckbox"
  };

  const actionsHeaderClasses = classNames("vuiTableHeaderActions", {
    "vuiTableHeaderActions--extended": actions && hasExpandableRows
  });

  // Tiles have no header row, so the select-all checkbox always appears above them.
  const hasTilesSelectAll = isTiles && onSelectRow !== undefined;

  // @ts-expect-error data-testid doesn't exist on {}.
  const { "data-testid": dataTestId, ...restProps } = rest;

  const wrapperClasses = classNames("vuiTableWrapper", {
    "vuiTableWrapper--stickyFirstColumn": hasStickyColumn,
    "vuiTableWrapper--scrolledSideways": hasStickyColumn && isScrolledSideways
  });

  const onScroll = hasStickyColumn
    ? (event: UIEvent<HTMLDivElement>) => setIsScrolledSideways(event.currentTarget.scrollLeft > 0)
    : undefined;

  return (
    // @ts-expect-error React doesn't support inert yet
    <div className={wrapperClasses} inert={isDisabled ? "" : null} data-testid={dataTestId} onScroll={onScroll}>
      {isDisabled && <div className="vuiTableBlock" />}
      {(hasSearch ||
        hasTilesSelectAll ||
        customControls ||
        (hasBulkActions && selectedRows && selectedRows.length > 0) ||
        Boolean(statusIndicator) ||
        Boolean(onReload)) && (
        <>
          <VuiFlexContainer
            spacing="s"
            alignItems="center"
            className={isHeaderSticky ? "vuiTableStickyHeader" : undefined}
            wrap
          >
            {/* Select-all checkbox for layouts without a header row. In table mode, it's only visible in narrow containers. */}
            {onSelectRow && (isResponsive || isTiles) && (
              <VuiFlexItem
                grow={false}
                shrink={false}
                className={isTiles ? undefined : "vuiTableHeader__responsiveSelectAllCheckbox"}
              >
                <VuiCheckbox label="Select all" {...selectAllCheckboxProps} />
              </VuiFlexItem>
            )}

            {/* Bulk actions */}
            {selectedRows && selectedRows.length > 0 && hasBulkActions && (
              <VuiFlexItem grow={false} shrink={false}>
                <VuiTableBulkActions selectedRows={selectedRows} actions={bulkActions} />
              </VuiFlexItem>
            )}

            {/* Search */}
            {hasSearch && (
              <VuiFlexItem grow={1} shrink={false}>
                <VuiTextInput fullWidth {...search} />
              </VuiFlexItem>
            )}

            {/* Custom controls */}
            {customControls && (
              <VuiFlexItem grow={false} shrink={false}>
                {customControls}
              </VuiFlexItem>
            )}

            {/* Status indicator and reload */}
            {(statusIndicator || onReload) && (
              <VuiFlexItem grow={1} shrink={false}>
                <VuiFlexContainer justifyContent="end" alignItems="center" spacing="s">
                  {statusIndicator && <VuiFlexItem grow={false}>{statusIndicator}</VuiFlexItem>}

                  {onReload && (
                    <VuiFlexItem grow={false}>
                      <VuiButtonSecondary color="neutral" onClick={() => onReload()} data-testid={reloadTestId}>
                        Reload
                      </VuiButtonSecondary>
                    </VuiFlexItem>
                  )}
                </VuiFlexContainer>
              </VuiFlexItem>
            )}
          </VuiFlexContainer>

          <VuiSpacer size="s" />
        </>
      )}

      <table className={classes} {...restProps}>
        {/* Without a header, nothing else sets the columns' widths. */}
        {!isTiles && !isHeaderVisible && (
          <colgroup>
            {hasSelectColumn && <col className="vuiTableHeaderSelect" />}
            {columns.map(({ name, width }) => (
              <col key={name} style={width ? { width } : undefined} />
            ))}
            {hasActionsColumn && <col className={actionsHeaderClasses} />}
          </colgroup>
        )}

        {!isTiles && isHeaderVisible && (
          <thead>
            <tr>
              {/* Checkbox column */}
              {onSelectRow && (
                <th className={classNames("vuiTableHeaderSelect", stickySelectClasses)}>
                  <VuiTableCell>
                    <VuiCheckbox {...selectAllCheckboxProps} />
                  </VuiTableCell>
                </th>
              )}

              {/* Row info */}
              {columns.map((column) => {
                const { name, width } = column;
                const styles = width ? { width } : undefined;

                return (
                  <th key={name} style={styles} className={getColumnClasses(column) || undefined}>
                    <VuiTableHeaderCell
                      column={column}
                      onSort={handleSort}
                      sortDirection={sortColumn === name ? sortDirection : "none"}
                    />
                  </th>
                );
              })}

              {/* Actions column */}
              {hasActionsColumn && <th className={actionsHeaderClasses} />}
            </tr>
          </thead>
        )}

        {groups && isInteractive ? groups.map(renderGroup) : <tbody>{tableContent}</tbody>}

        {footerRows && footerRows.length > 0 && isInteractive && (
          <VuiTableFooter
            rows={footerRows}
            columns={columns}
            hasSelectColumn={hasSelectColumn}
            hasActionsColumn={hasActionsColumn}
            isFirstColumnSticky={hasStickyColumn}
          />
        )}
      </table>

      {/* Pagination */}
      {!pagination ? undefined : isComplexPagination(pagination) ? (
        <>
          <VuiSpacer size="xs" />
          <VuiPagination isDisabled={!isInteractive} {...pagination} />
        </>
      ) : (
        <>
          <VuiSpacer size="xs" />
          <VuiTablePager isDisabled={!isInteractive} {...pagination} />
        </>
      )}
    </div>
  );
};
