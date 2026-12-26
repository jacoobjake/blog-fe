"use client";

import { ROUND_THEME_SWITCH_CLASS } from "@/components/nav/public/header";
import { Button, cn } from "@heroui/react";
import { useRouter } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";

type BackButtonProps = {
  href?: string;
};

export default function BackButton({ href }: BackButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    if (href) {
      router.push(href);
    } else {
      router.back();
    }
  };

  return (
    <Button
      variant="ghost"
      isIconOnly
      aria-label="Go back"
      className={cn(ROUND_THEME_SWITCH_CLASS, "shrink-0")}
      onClick={handleClick}
    >
      <FiArrowLeft />
    </Button>
  );
}
