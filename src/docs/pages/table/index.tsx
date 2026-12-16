import { Table } from "./Table";
import { Groups } from "./Groups";
import { StickyFirstColumn } from "./StickyFirstColumn";

const TableSource = require("!!raw-loader!./Table");
const GroupsSource = require("!!raw-loader!./Groups");
const StickyFirstColumnSource = require("!!raw-loader!./StickyFirstColumn");

export const table = {
  name: "Table",
  path: "/table",
  examples: [
    {
      name: "Table",
      component: <Table />,
      source: TableSource.default.toString()
    },
    {
      name: "Groups and footer",
      component: <Groups />,
      source: GroupsSource.default.toString()
    },
    {
      name: "Sticky first column",
      component: <StickyFirstColumn />,
      source: StickyFirstColumnSource.default.toString()
    }
  ]
};
