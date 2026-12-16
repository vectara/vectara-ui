import { ComponentProps } from "react";
import { createPortal } from "react-dom";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { VuiTable } from "./Table";
import { renderWithContext } from "../context/Context.test.util";

// The form components import Monaco, which Jest can't parse. The table doesn't use it.
jest.mock("monaco-editor/esm/vs/editor/editor.api", () => ({}));

type Fruit = { id: string; name: string; count: number };

const apple = { id: "apple", name: "Apple", count: 1 };
const banana = { id: "banana", name: "Banana", count: 2 };
const lemon = { id: "lemon", name: "Lemon", count: 3 };

const columns = [
  { name: "name", header: { render: () => "Name" } },
  { name: "count", header: { render: () => "Count" } }
];

const groups = [
  { id: "sweet", heading: "Sweet", cells: { count: "3 sweet" }, rows: [apple, banana], testId: "sweetGroup" },
  { id: "sour", heading: "Sour", rows: [lemon], testId: "sourGroup" },
  { id: "bitter", heading: "Bitter", rows: [], testId: "bitterGroup" }
];

const footerRows = [{ id: "total", cells: { name: "Total", count: "6 fruits" }, testId: "totalRow" }];

const rowDecorator = ({ id }: Fruit) => ({ "data-testid": id });

const renderTable = (props: Partial<ComponentProps<typeof VuiTable<Fruit>>>) => {
  const allProps = { idField: "id", columns, rowDecorator, ...props } as ComponentProps<typeof VuiTable<Fruit>>;
  renderWithContext(<VuiTable<Fruit> {...allProps} />);
};

describe("VuiTable", () => {
  describe("groups", () => {
    it("renders each group's rows beneath its heading", () => {
      renderTable({ groups });

      const sweet = within(screen.getByTestId("sweetGroup"));
      expect(sweet.getByRole("rowheader")).toHaveTextContent("Sweet");
      expect(sweet.getByText("3 sweet")).toBeInTheDocument();
      expect(sweet.getByTestId("apple")).toBeInTheDocument();
      expect(sweet.getByTestId("banana")).toBeInTheDocument();
      expect(sweet.queryByTestId("lemon")).not.toBeInTheDocument();
    });

    it("spans the table with a heading that has no cells", () => {
      renderTable({ groups, selection: { onSelectRow: jest.fn() }, actions: [{ label: "Edit" }] });

      expect(within(screen.getByTestId("sourGroup")).getByRole("rowheader")).toHaveAttribute("colspan", "4");
    });

    it("renders the heading of a group without rows", () => {
      renderTable({ groups: [groups[2]] });

      expect(within(screen.getByTestId("bitterGroup")).getByRole("rowheader")).toHaveTextContent("Bitter");
    });

    it("continues row indices across groups", () => {
      renderTable({
        groups,
        columns: [{ name: "index", header: {}, render: (_, rowIndex) => `Row ${rowIndex}` }]
      });

      expect(screen.getByTestId("apple")).toHaveTextContent("Row 0");
      expect(screen.getByTestId("banana")).toHaveTextContent("Row 1");
      expect(screen.getByTestId("lemon")).toHaveTextContent("Row 2");
    });

    it("selects rows across groups", async () => {
      const onSelectRow = jest.fn();
      renderTable({ groups, isResponsive: false, selection: { selectedRows: [apple], onSelectRow } });

      await userEvent.click(within(screen.getByTestId("lemon")).getByRole("checkbox"));
      expect(onSelectRow).toHaveBeenLastCalledWith([apple, lemon]);

      await userEvent.click(screen.getByTestId("selectAllRowsCheckbox"));
      expect(onSelectRow).toHaveBeenLastCalledWith([apple, banana, lemon]);
    });
  });

  describe("footer", () => {
    it("renders beneath the rows", () => {
      renderTable({ rows: [apple], footerRows });

      const [, body, footer] = screen.getAllByRole("rowgroup");
      expect(within(body).getByTestId("apple")).toBeInTheDocument();
      expect(within(footer).getByTestId("totalRow")).toBeInTheDocument();
      expect(screen.getByTestId("totalRow")).toHaveTextContent("Total");
      expect(screen.getByTestId("totalRow")).toHaveTextContent("6 fruits");
    });

    it.each([
      ["loading", { rows: [apple], isLoading: true }],
      ["empty", { rows: [] }],
      ["replaced by content", { rows: [apple], content: "Error" }]
    ])("is hidden when the table is %s", (_, props) => {
      renderTable({ ...props, footerRows } as Partial<ComponentProps<typeof VuiTable<Fruit>>>);

      expect(screen.queryByTestId("totalRow")).not.toBeInTheDocument();
    });
  });

  describe("onRowClick", () => {
    it("is called with the clicked row", async () => {
      const onRowClick = jest.fn();
      renderTable({ rows: [apple, banana], onRowClick });

      await userEvent.click(screen.getByText("Banana"));
      expect(onRowClick).toHaveBeenCalledTimes(1);
      expect(onRowClick).toHaveBeenCalledWith(banana);
    });

    it("ignores clicks on interactive elements in the row", async () => {
      const onRowClick = jest.fn();
      renderTable({
        rows: [apple],
        onRowClick,
        selection: { onSelectRow: jest.fn() },
        columns: [
          {
            name: "name",
            header: {},
            render: () => (
              <button>
                <span>Remove</span>
              </button>
            )
          }
        ]
      });

      await userEvent.click(screen.getByText("Remove"));
      await userEvent.click(within(screen.getByTestId("apple")).getByRole("checkbox"));
      expect(onRowClick).not.toHaveBeenCalled();
    });

    it("ignores clicks in portals opened from the row", async () => {
      const onRowClick = jest.fn();
      renderTable({
        rows: [apple],
        onRowClick,
        columns: [{ name: "name", header: {}, render: () => createPortal(<p>Drawer</p>, document.body) }]
      });

      await userEvent.click(screen.getByText("Drawer"));
      expect(onRowClick).not.toHaveBeenCalled();
    });

    it("ignores clicks on group headings", async () => {
      const onRowClick = jest.fn();
      renderTable({ groups, onRowClick });

      await userEvent.click(screen.getByText("Sweet"));
      expect(onRowClick).not.toHaveBeenCalled();
    });
  });

  describe("isHeaderVisible", () => {
    it("removes the header row when false", () => {
      renderTable({ rows: [apple], isHeaderVisible: false });

      expect(screen.queryByRole("columnheader")).not.toBeInTheDocument();
      expect(screen.getByTestId("apple")).toBeInTheDocument();
    });
  });
});
