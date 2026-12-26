"use client";

import { Toast } from "@heroui/react";

export function AppToastProvider() {
  return (
    <Toast.Provider
      placement="bottom"
      // Sit above an admin form's Save bar on phones instead of covering it.
      className="max-md:[body:has([data-bottom-bar])_&]:bottom-24"
    />
  );
}
