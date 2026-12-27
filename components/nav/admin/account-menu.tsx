"use client";

import { useAuth } from "@/hooks/auth";
import { Button, Popover, cn } from "@heroui/react";
import { buttonVariants } from "@heroui/styles";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FiLogOut, FiUser } from "react-icons/fi";
import { LuChevronDown } from "react-icons/lu";
import UserInitial from "./user-initial";

export default function AdminAccountMenu() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await logout();
    router.push("/admin/login");
  };

  return (
    <Popover key={pathname}>
      <Button
        variant="ghost"
        className="h-11 gap-2.5 rounded-full border border-border-secondary bg-surface pl-1.5 pr-4 text-[15px] font-semibold text-foreground hover:bg-surface-secondary"
      >
        <UserInitial name={user?.name} className="size-[34px]" />
        <span className="max-w-40 truncate">{user?.name}</span>
        <LuChevronDown aria-hidden="true" className="size-4" />
      </Button>
      <Popover.Content className="w-48" placement="bottom end">
        <Popover.Dialog
          aria-label="Account"
          className="flex flex-col gap-1 p-2"
        >
          <Link
            href="/admin/profile"
            className={cn(
              buttonVariants({ variant: "ghost", fullWidth: true }),
              "h-11 justify-start",
            )}
          >
            <FiUser aria-hidden="true" />
            Profile
          </Link>
          <Button
            variant="ghost"
            onPress={handleLogout}
            className="h-11 w-full justify-start"
          >
            <FiLogOut aria-hidden="true" />
            Log out
          </Button>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  );
}
