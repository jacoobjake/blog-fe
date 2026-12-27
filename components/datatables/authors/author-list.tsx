"use client";

import { ROUND_THEME_SWITCH_CLASS } from "@/components/nav/public/header";
import { LinkButton } from "@/components/ui/nav";
import AuthorFilters from "@/components/authors/author-filters";
import { authorApi } from "@/lib/apis";
import type { AuthorProfile } from "@/lib/types";
import {
  authorOrderByToGraphql,
  sortingStateToAuthorOrderBy,
  type AuthorListFilters,
} from "@/lib/utils/author-filters";
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  ColumnDef,
  getCoreRowModel,
  PaginationState,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FiEdit2 } from "react-icons/fi";
import HeroTableLayout from "../layouts/hero-table";
import { toSortingState } from "../layouts/utils";

function EditAuthorLink({ id }: { id: AuthorProfile["id"] }) {
  return (
    <LinkButton
      href={`/admin/authors/${id}`}
      variant="outline"
      aria-label="Edit author"
      className={`${ROUND_THEME_SWITCH_CLASS} shrink-0 px-0 md:w-11`}
    >
      <FiEdit2 aria-hidden="true" />
    </LinkButton>
  );
}

export default function AuthorList() {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState<AuthorListFilters>({});
  const [sorting, setSorting] = useState<SortingState>([
    { id: "name", desc: false },
  ]);

  const columns = useMemo<ColumnDef<AuthorProfile>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Name",
        enableSorting: true,
        cell: (info) => (
          <Link
            href={`/admin/authors/${info.row.original.id}`}
            className="text-base font-bold text-foreground no-underline hover:text-accent-strong"
          >
            {info.getValue<string>()}
          </Link>
        ),
      },
      {
        id: "user.name",
        accessorFn: (row) => row.user?.name,
        header: "Linked user",
        enableSorting: false,
        cell: (info) => {
          const user = info.row.original.user;

          if (!user) {
            return <span className="text-muted">No linked user</span>;
          }

          return (
            <div>
              <p>{user.name}</p>
              {user.email && <p className="text-sm text-muted">{user.email}</p>}
            </div>
          );
        },
      },
      {
        id: "actions",
        header: () => <span className="sr-only">Actions</span>,
        enableSorting: false,
        cell: (info) => (
          <div className="flex justify-end">
            <EditAuthorLink id={info.row.original.id} />
          </div>
        ),
      },
    ],
    [],
  );

  const [paginationState, setPaginationState] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const queryVariables = useMemo(
    () => ({
      pagination: paginationState,
      filters,
      sorting,
      orderBy: sortingStateToAuthorOrderBy(sorting),
    }),
    [filters, paginationState, sorting],
  );

  const query = useQuery({
    queryKey: ["authors", queryVariables],
    queryFn: async () => {
      return authorApi.listAuthorProfiles({
        first: paginationState.pageSize,
        page: paginationState.pageIndex + 1,
        name: filters.name,
        orderBy: authorOrderByToGraphql(sortingStateToAuthorOrderBy(sorting)),
      });
    },
    placeholderData: keepPreviousData,
  });

  const { data, isPlaceholderData } = query;
  const defaultData = useMemo(() => [], []);

  const table = useReactTable({
    data: data?.data ?? defaultData,
    columns,
    rowCount: data?.paginatorInfo?.total ?? 0,
    state: {
      pagination: paginationState,
      sorting,
    },
    onPaginationChange: setPaginationState,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    manualSorting: true,
    enableSortingRemoval: false,
  });

  useEffect(() => {
    setPaginationState((prev) => ({ ...prev, pageIndex: 0 }));
  }, [filters, sorting]);

  useEffect(() => {
    if (!isPlaceholderData && data?.paginatorInfo?.hasMorePages) {
      queryClient.setQueryData(["authors", queryVariables], data);
    }
  }, [data, isPlaceholderData, queryClient, queryVariables]);

  return (
    <div className="@container w-full min-h-full flex flex-col gap-4">
      <AuthorFilters filters={filters} onChange={setFilters} />
      <HeroTableLayout
        ariaLabel="Authors"
        table={table}
        query={query}
        onSortChange={(descriptor) => table.setSorting(toSortingState(descriptor))}
        renderCard={({ original: author }) => (
          <article className="flex items-center gap-3 rounded-[22px] border border-border bg-surface py-4 pl-[18px] pr-3.5">
            <div className="min-w-0 flex-1">
              <Link
                href={`/admin/authors/${author.id}`}
                className="break-words text-[17px] font-bold text-foreground no-underline hover:text-accent-strong"
              >
                {author.name}
              </Link>
              <p className="mt-0.5 break-words text-[15px] text-muted">
                {author.user
                  ? author.user.email || author.user.name
                  : "No linked user"}
              </p>
            </div>
            <EditAuthorLink id={author.id} />
          </article>
        )}
      />
    </div>
  );
}
