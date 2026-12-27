"use client";

import {
  EmptyState,
  ListBox,
  Select,
  Skeleton,
  Button,
  Table as HeroTable,
  cn,
  type SortDescriptor,
} from "@heroui/react";
import type { UseQueryResult } from "@tanstack/react-query";
import { flexRender, type Row, type Table } from "@tanstack/react-table";
import { Fragment, useMemo, type ReactNode } from "react";
import { FaChevronUp } from "react-icons/fa6";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { PiTray } from "react-icons/pi";
import { toSortDescriptor } from "./utils";

type HeroTableLayoutProps<T> = {
  table: Table<T>;
  query: Pick<UseQueryResult, "isLoading" | "isError" | "isFetching" | "error">;
  ariaLabel: string;
  onSortChange?: (descriptor: SortDescriptor) => void;
  /** How a row looks where a table doesn't fit. */
  renderCard: (row: Row<T>) => ReactNode;
};

/** A paginated list: a table where its container has room for one, cards otherwise. Needs an `@container` ancestor. */
export default function HeroTableLayout<T>({
  table,
  query,
  ariaLabel,
  onSortChange,
  renderCard,
}: HeroTableLayoutProps<T>) {
  const rows = table.getRowModel().rows;
  const { pageSize } = table.getState().pagination;
  const columnCount = table.getVisibleLeafColumns().length;
  const sorting = table.getState().sorting;
  const showLoadingRows = query.isLoading && rows.length === 0;

  const sortDescriptor = useMemo(() => toSortDescriptor(sorting), [sorting]);

  const emptyState = (
    <EmptyState className="flex w-full flex-col items-center justify-center gap-4 py-10 text-center">
      <PiTray aria-hidden="true" />
      <span className="text-sm text-muted">No results found</span>
    </EmptyState>
  );

  return (
    <div className="flex flex-col gap-4">
      <HeroTable className="hidden rounded-[22px] border border-border bg-surface p-0 @min-[824px]:grid">
        <HeroTable.ScrollContainer>
          <HeroTable.Content
            aria-label={ariaLabel}
            sortDescriptor={sortDescriptor}
            onSortChange={(descriptor) => onSortChange?.(descriptor)}
          >
            <HeroTable.Header>
              {table.getHeaderGroups().map((headerGroup) => (
                <Fragment key={headerGroup.id}>
                  {headerGroup.headers.map((header, index) => (
                    <HeroTable.Column
                      key={header.id}
                      id={header.column.id}
                      isRowHeader={index === 0}
                      allowsSorting={header.column.getCanSort()}
                      className="px-4 py-3 text-sm font-semibold after:hidden"
                    >
                      {({ sortDirection }) => (
                        <SortableColumnHeader sortDirection={sortDirection}>
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                        </SortableColumnHeader>
                      )}
                    </HeroTable.Column>
                  ))}
                </Fragment>
              ))}
            </HeroTable.Header>
            <HeroTable.Body
              renderEmptyState={() => (showLoadingRows ? null : emptyState)}
            >
              {showLoadingRows
                ? Array.from({ length: pageSize }).map((_, rowIndex) => (
                    <HeroTable.Row
                      key={`loading-${rowIndex}`}
                      id={`loading-${rowIndex}`}
                    >
                      {Array.from({ length: columnCount }).map(
                        (_, colIndex) => (
                          <HeroTable.Cell
                            key={`loading-${rowIndex}-${colIndex}`}
                          >
                            <Skeleton className="h-5 w-full rounded-md" />
                          </HeroTable.Cell>
                        ),
                      )}
                    </HeroTable.Row>
                  ))
                : rows.map((row) => (
                    <HeroTable.Row key={row.id} id={row.id}>
                      {row.getVisibleCells().map((cell) => (
                        <HeroTable.Cell
                          key={cell.id}
                          className="rounded-none! border-border py-3.5 text-[15px]"
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext(),
                          )}
                        </HeroTable.Cell>
                      ))}
                    </HeroTable.Row>
                  ))}
            </HeroTable.Body>
          </HeroTable.Content>
        </HeroTable.ScrollContainer>
      </HeroTable>

      <div className="flex flex-col gap-3 @min-[824px]:hidden">
        {showLoadingRows
          ? Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-28 w-full rounded-[22px]" />
            ))
          : rows.length === 0
            ? emptyState
            : rows.map((row) => (
                <Fragment key={row.id}>{renderCard(row)}</Fragment>
              ))}
      </div>

      <TablePager table={table} isLoading={showLoadingRows} />
    </div>
  );
}

const PAGE_SIZES = [10, 20, 30, 40, 50];
const PAGE_BUTTON_CLASS =
  "size-11 shrink-0 rounded-full border border-border-secondary bg-surface text-foreground hover:bg-surface-secondary md:size-11";

function TablePager<T>({
  table,
  isLoading,
}: {
  table: Table<T>;
  isLoading: boolean;
}) {
  const { pageSize, pageIndex } = table.getState().pagination;
  const total = table.getRowCount();
  const start = pageIndex * pageSize + 1;
  const end = start + table.getRowModel().rows.length - 1;
  const resultsLabel = `${total.toLocaleString()} ${total === 1 ? "result" : "results"}`;
  const pageLabel = isLoading
    ? "Loading…"
    : `Page ${pageIndex + 1} of ${Math.max(table.getPageCount(), 1).toLocaleString()}`;

  return (
    <nav
      aria-label="Pages"
      className="flex items-center justify-between gap-3 text-[15px]"
    >
      <span className="hidden text-muted @min-[824px]:inline">
        {isLoading
          ? "Loading results…"
          : total === 0
            ? "0 results"
            : `${start} to ${end} of ${resultsLabel}`}
      </span>
      <div className="flex flex-1 items-center justify-between gap-2.5 @min-[824px]:flex-none">
        <Select
          className="hidden w-32 @min-[824px]:flex"
          aria-label="Rows per page"
          value={pageSize}
          isDisabled={isLoading}
          onChange={(value) => table.setPageSize(Number(value))}
        >
          <Select.Trigger className="min-h-11 items-center border border-border-secondary text-[15px] shadow-none">
            Show {pageSize}
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              {PAGE_SIZES.map((size) => (
                <ListBox.Item key={size} id={size} textValue={`Show ${size}`}>
                  Show {size}
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Popover>
        </Select>
        <Button
          variant="ghost"
          isIconOnly
          aria-label="Previous page"
          className={PAGE_BUTTON_CLASS}
          isDisabled={isLoading || !table.getCanPreviousPage()}
          onPress={() => table.previousPage()}
        >
          <LuChevronLeft />
        </Button>
        <span className="text-center @max-[824px]:text-muted">
          {pageLabel}
          {!isLoading && <span className="@min-[824px]:hidden"> · {resultsLabel}</span>}
        </span>
        <Button
          variant="ghost"
          isIconOnly
          aria-label="Next page"
          className={PAGE_BUTTON_CLASS}
          isDisabled={isLoading || !table.getCanNextPage()}
          onPress={() => table.nextPage()}
        >
          <LuChevronRight />
        </Button>
      </div>
    </nav>
  );
}

function SortableColumnHeader({
  children,
  sortDirection,
}: {
  children: ReactNode;
  sortDirection?: "ascending" | "descending";
}) {
  return (
    <span className="flex items-center gap-2">
      {children}
      {!!sortDirection && (
        <FaChevronUp
          aria-hidden="true"
          className={cn(
            "size-3 transform transition-transform duration-100 ease-out",
            sortDirection === "descending" ? "rotate-180" : "",
          )}
        />
      )}
    </span>
  );
}
