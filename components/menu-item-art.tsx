import type { ComponentType } from "react";

import type { MenuItem } from "@/lib/menu-data";
import { cn } from "@/lib/utils";

/** Small decorative SVGs per item for menu cards */
function IconLatte({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <title>Latte illustration</title>
      <path
        d="M12 14h18v16a6 6 0 01-6 6H18a6 6 0 01-6-6V14z"
        className="fill-primary/20 stroke-primary"
        strokeWidth="1.5"
      />
      <path
        d="M30 18h4a4 4 0 014 4v2a4 4 0 01-4 4h-4"
        className="stroke-primary"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M16 10c2 2 4 3 8 3s6-1 8-3"
        className="stroke-muted-foreground"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconCappuccino({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <title>Cappuccino illustration</title>
      <ellipse
        cx="22"
        cy="34"
        rx="10"
        ry="3"
        className="fill-primary/15 stroke-primary/40"
        strokeWidth="1"
      />
      <path
        d="M14 16h16v14a5 5 0 01-5 5h-6a5 5 0 01-5-5V16z"
        className="fill-primary/20 stroke-primary"
        strokeWidth="1.5"
      />
      <circle cx="18" cy="14" r="1.5" className="fill-muted-foreground/60" />
      <circle cx="22" cy="12" r="1.5" className="fill-muted-foreground/50" />
      <circle cx="26" cy="14" r="1.5" className="fill-muted-foreground/60" />
    </svg>
  );
}

function IconColdBrew({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <title>Cold brew illustration</title>
      <path
        d="M16 12h12l2 22a4 4 0 01-4 4h-8a4 4 0 01-4-4l2-22z"
        className="fill-primary/15 stroke-primary"
        strokeWidth="1.5"
      />
      <path
        d="M14 12h18M20 8h6"
        className="stroke-primary"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M30 18h6l2 6h-8"
        className="stroke-muted-foreground"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconMatcha({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <title>Matcha illustration</title>
      <path
        d="M14 18h20v14a5 5 0 01-5 5H19a5 5 0 01-5-5V18z"
        className="fill-emerald-600/15 stroke-emerald-700"
        strokeWidth="1.5"
      />
      <path
        d="M24 10c-4 4-8 6-8 8h16c0-2-4-4-8-8z"
        className="fill-emerald-600/30 stroke-emerald-800/60"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function IconCroissant({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <title>Croissant illustration</title>
      <path
        d="M10 28c8-6 20-6 28 0-2 4-8 8-14 8s-12-4-14-8z"
        className="fill-amber-200/80 stroke-amber-800/50"
        strokeWidth="1.5"
      />
      <path
        d="M14 26c4-2 8-3 10-3M24 23c2 0 6 1 10 3"
        className="stroke-amber-900/30"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconToast({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <title>Toast illustration</title>
      <rect
        x="10"
        y="18"
        width="28"
        height="18"
        rx="2"
        className="fill-amber-100/90 stroke-amber-900/40"
        strokeWidth="1.5"
      />
      <path
        d="M14 22h20M14 26h16"
        className="stroke-lime-700/50"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="28" cy="24" r="2" className="fill-lime-600/40" />
    </svg>
  );
}

function IconSandwich({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <title>Sandwich illustration</title>
      <path
        d="M8 20h32l-2 4H10l-2-4z"
        className="fill-amber-200/90 stroke-amber-900/40"
        strokeWidth="1.2"
      />
      <rect
        x="10"
        y="24"
        width="28"
        height="6"
        rx="1"
        className="fill-primary/20 stroke-primary/50"
        strokeWidth="1"
      />
      <path
        d="M8 32h32v4a2 2 0 01-2 2H10a2 2 0 01-2-2v-4z"
        className="fill-amber-100 stroke-amber-900/40"
        strokeWidth="1.2"
      />
    </svg>
  );
}

const ITEM_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  latte: IconLatte,
  cappuccino: IconCappuccino,
  "cold-brew": IconColdBrew,
  matcha: IconMatcha,
  croissant: IconCroissant,
  "avocado-toast": IconToast,
  "breakfast-sandwich": IconSandwich,
};

export function MenuItemArt({
  item,
  className,
}: {
  item: MenuItem;
  className?: string;
}) {
  const Icon = ITEM_ICONS[item.id] ?? IconLatte;
  return (
    <div
      className={cn(
        "flex size-16 shrink-0 items-center justify-center rounded-2xl bg-muted/60 ring-1 ring-border/60",
        className,
      )}
      aria-hidden
    >
      <Icon className="size-12" />
    </div>
  );
}
