"use client";

import React from "react";
import { UGFProvider } from "@tychilabs/react-ugf";

export function UGFWrapper({ children }: { children: React.ReactNode }) {
  return <UGFProvider>{children}</UGFProvider>;
}
