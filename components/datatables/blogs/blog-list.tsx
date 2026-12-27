"use client";

import BlogCard from "@/components/blogs/blog-card";
import BlogFilters from "@/components/blogs/blog-filters";
import BlogSortSelect from "@/components/blogs/blog-sort-select";
import BlogStatusChip from "@/components/blogs/blog-status-chip";
import DeleteBlogButton from "@/components/blogs/delete-blog-button";
import OpenEditorButton from "@/components/editors/open-editor-btn";
import { useBlogTags } from "@/hooks/blogs";
import { useAuth } from "@/hooks/auth";
import { blogApi } from "@/lib/apis";
import { Blog } from "@/lib/types";
import { canManageBlog } from "@/lib/utils/blog-permissions";
import {
  sortingStateToOrderBy,
  type BlogListFilters,
} from "@/lib/utils/blog-filters";
import { dateToDatetimeString } from "@/lib/utils";
import { getBlogAuthorName } from "@/lib/utils/blog-author";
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
import HeroTableLayout from "../layouts/hero-table";
import { toSortingState } from "../layouts/utils";

export default function BlogList() {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const { data: tagOptions = [] } = useBlogTags();
  const [filters, setFilters] = useState<BlogListFilters>({});
  const [sorting, setSorting] = useState<SortingState>([
    { id: "updated_at", desc: true },
  ]);

  const columns = useMemo<ColumnDef<Blog>[]>(
    () => [
      {
        accessorKey: "title",
        header: "Title",
        enableSorting: true,
        cell: (info) => (
          <div className="min-w-52">
            <Link
              href={`/admin/blogs/${info.row.original.slug}`}
              className="text-base font-bold text-foreground no-underline hover:text-accent-strong"
            >
              {info.getValue<string>()}
            </Link>
            <p className="mt-0.5 text-muted">
              {getBlogAuthorName(info.row.original)}
            </p>
          </div>
        ),
      },
      {
        accessorKey: "tags",
        header: "Tags",
        enableSorting: false,
        cell: (info) => {
          const tags = info.row.original.tags ?? [];
          if (tags.length === 0) return <span className="text-muted">—</span>;

          return (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag.name}
                  className="rounded-full border border-border px-2.5 py-1 text-[13px]"
                >
                  {tag.name}
                </span>
              ))}
            </div>
          );
        },
      },
      {
        accessorKey: "is_published",
        enableSorting: false,
        cell: (info) => <BlogStatusChip isPublished={info.getValue<boolean>()} />,
        header: "Status",
      },
      {
        accessorKey: "updated_at",
        header: "Updated",
        enableSorting: true,
        cell: (info) => (
          <span className="whitespace-nowrap text-muted">
            {dateToDatetimeString(info.row.original.updated_at)}
          </span>
        ),
      },
      {
        id: "actions",
        header: () => <span className="sr-only">Actions</span>,
        enableSorting: false,
        cell: (info) => (
          <div className="flex items-center justify-end gap-2">
            <OpenEditorButton slug={info.row.original.slug} />
            {canManageBlog(user, info.row.original) && (
              <DeleteBlogButton
                slug={info.row.original.slug}
                title={info.row.original.title}
              />
            )}
          </div>
        ),
      },
    ],
    [user],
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
      orderBy: sortingStateToOrderBy(sorting),
    }),
    [filters, paginationState, sorting],
  );

  const query = useQuery({
    queryKey: ["blogs", queryVariables],
    queryFn: async () => {
      const data = await blogApi.listBlogs({
        first: paginationState.pageSize,
        page: paginationState.pageIndex + 1,
        title: filters.title,
        author: filters.author,
        tags: filters.tags,
        is_published: filters.is_published,
        orderBy: sortingStateToOrderBy(sorting),
      });
      return data;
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
      queryClient.setQueryData(["blogs", queryVariables], data);
    }
  }, [data, isPlaceholderData, queryClient, queryVariables]);

  return (
    <div className="@container w-full min-h-full flex flex-col gap-4">
      <BlogFilters
        filters={filters}
        onChange={setFilters}
        tagSuggestions={tagOptions.map((tag) => tag.name)}
        sortControl={<BlogSortSelect sorting={sorting} onChange={setSorting} />}
      />
      {/* The cards have no column headers to sort by. */}
      <div className="hidden w-52 self-end md:block @min-[824px]:hidden">
        <BlogSortSelect sorting={sorting} onChange={setSorting} />
      </div>
      <HeroTableLayout
        ariaLabel="Blogs"
        table={table}
        query={query}
        onSortChange={(descriptor) => table.setSorting(toSortingState(descriptor))}
        renderCard={({ original: blog }) => (
          <BlogCard
            blog={blog}
            showTags
            actions={
              canManageBlog(user, blog) && (
                <DeleteBlogButton slug={blog.slug} title={blog.title} />
              )
            }
          />
        )}
      />
    </div>
  );
}
