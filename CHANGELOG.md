## `main`

**Bug fixes**

- Scroll `VuiTabs` horizontally when its content overflows its container.
- Left-align `VuiTable` header text that wraps onto multiple lines.
- Fix `VuiPopover`, `VuiModal`, and `VuiDrawer` staying visible when they close right after opening.

**Non-breaking changes**

- Add `title` to `VuiTable` columns, to show text such as a truncated cell's full value on hover.
- Add `displayMode` and `tileRenderer` to `VuiTable`, to show rows as tiles. In table mode, the tile renderer replaces the columns in narrow containers.
- Add `groups` to `VuiTable`, to show rows beneath headings. A heading can have its own cells per column.
- Add `footerRows` to `VuiTable`, for rows beneath the body such as totals.
- Add `isFirstColumnSticky` to `VuiTable`, to keep the first column in place while the table scrolls sideways.
- Add `onRowClick` to `VuiTable`. It ignores clicks on links, buttons, and other interactive elements in the row.
- Add `isHeaderVisible` to `VuiTable`, and `align` to its columns.

**Breaking changes**

...
