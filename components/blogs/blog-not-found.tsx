import { buttonVariants } from "@heroui/styles";
import Link from "next/link";

export default function BlogNotFound() {
  return (
    <div className="flex min-h-full w-full flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="font-serif text-4xl font-bold">Blog not found</h1>
      <p className="max-w-md text-muted">
        This blog may have been renamed or deleted. Look for it in the blog
        list.
      </p>
      <Link href="/admin/blogs" className={buttonVariants({ variant: "primary" })}>
        Back to blogs
      </Link>
    </div>
  );
}
