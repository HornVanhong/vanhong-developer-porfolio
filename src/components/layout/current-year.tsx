"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};
const getYear = () => new Date().getFullYear();
const getServerYear = () => null;

/**
 * The year is read on the client only, so the statically prerendered
 * page never ships a stale value.
 */
export function CurrentYear() {
  const year = useSyncExternalStore(noopSubscribe, getYear, getServerYear);
  return <>{year}</>;
}
