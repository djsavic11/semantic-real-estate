"use client";

import type { ReactElement, ReactNode } from "react";
import { Children, isValidElement, useEffect, useMemo, useRef, useState } from "react";

import { ListingCard } from "@/components/listings/ListingCard";
import type { ListingCardDto } from "@/server/services/listingsService";

type TransactionType = "sale" | "rent";
type PropertyType = "apartment" | "house" | "office" | "land" | "garageParking";

const selectButtonClassName =
  "w-full rounded-md border border-slate-200 bg-white py-2 pl-3 pr-12 text-left text-sm shadow-sm focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200 disabled:cursor-not-allowed disabled:opacity-70";

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      className={className ?? "h-5 w-5"}
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.94l3.71-3.71a.75.75 0 1 1 1.06 1.06l-4.24 4.24a.75.75 0 0 1-1.06 0L5.21 8.29a.75.75 0 0 1 .02-1.08Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      className={className ?? "h-4 w-4"}
    >
      <path
        fillRule="evenodd"
        d="M16.704 5.293a1 1 0 0 1 0 1.414l-7.3 7.3a1 1 0 0 1-1.414 0l-3.6-3.6a1 1 0 1 1 1.414-1.414l2.893 2.893 6.593-6.593a1 1 0 0 1 1.414 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

type ParsedSelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

function parseSelectOptions(children: ReactNode): ParsedSelectOption[] {
  const result: ParsedSelectOption[] = [];

  for (const child of Children.toArray(children)) {
    if (!isValidElement(child)) continue;
    if (child.type === "option") {
      const optionEl = child as ReactElement<{
        value?: unknown;
        disabled?: boolean;
        children?: ReactNode;
      }>;
      const value = String(optionEl.props.value ?? "");
      const label =
        typeof optionEl.props.children === "string" || typeof optionEl.props.children === "number"
          ? String(optionEl.props.children)
          : value;
      result.push({ value, label, disabled: Boolean(optionEl.props.disabled) });
      continue;
    }

    if (child.type === "optgroup") {
      const optgroupEl = child as ReactElement<{ children?: ReactNode }>;
      const nested = parseSelectOptions(optgroupEl.props.children as ReactNode);
      result.push(...nested);
    }
  }

  return result;
}

function Select<TValue extends string>({
  value,
  onValueChange,
  children,
  className,
  disabled
}: {
  value: TValue;
  onValueChange: (next: TValue) => void;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const options = useMemo(() => parseSelectOptions(children), [children]);

  const selectedIndex = useMemo(() => options.findIndex((opt) => opt.value === value), [options, value]);

  const selectedLabel = useMemo(() => {
    const selected = options.find((opt) => opt.value === value);
    if (selected) return selected.label;
    const fallback = options[0];
    return fallback ? fallback.label : "";
  }, [options, value]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      const container = containerRef.current;
      if (!container || !target) return;
      if (!container.contains(target)) setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown, { capture: true });
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, { capture: true });
    };
  }, [open]);

  const initialActiveIndex = selectedIndex >= 0 ? selectedIndex : 0;

  function selectByIndex(index: number) {
    const opt = options[index];
    if (!opt || opt.disabled) return;
    onValueChange(opt.value as TValue);
    setOpen(false);
  }

  function moveActive(delta: number) {
    if (!options.length) return;
    let next = activeIndex;
    for (let i = 0; i < options.length; i += 1) {
      next = (next + delta + options.length) % options.length;
      if (!options[next]?.disabled) break;
    }
    setActiveIndex(next);
  }

  function openMenu() {
    if (disabled) return;
    setOpen(true);
    setActiveIndex(initialActiveIndex);
    requestAnimationFrame(() => {
      menuRef.current?.focus();
    });
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        className={[selectButtonClassName, className].filter(Boolean).join(" ")}
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => {
          setOpen((prev) => {
            const next = !prev;
            if (next) {
              setActiveIndex(initialActiveIndex);
              requestAnimationFrame(() => {
                menuRef.current?.focus();
              });
            }
            return next;
          });
        }}
        onKeyDown={(event) => {
          if (disabled) return;
          if (event.key === "ArrowDown" && !open) {
            event.preventDefault();
            openMenu();
            return;
          }
          if (event.key === "ArrowUp" && !open) {
            event.preventDefault();
            openMenu();
            return;
          }
          if (open && event.key === "ArrowDown") {
            event.preventDefault();
            moveActive(1);
          }
          if (open && event.key === "ArrowUp") {
            event.preventDefault();
            moveActive(-1);
          }
          if (open && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            if (activeIndex >= 0) selectByIndex(activeIndex);
          }
          if (open && event.key === "Escape") {
            event.preventDefault();
            setOpen(false);
          }
        }}
      >
        <span className="block truncate">{selectedLabel}</span>
        <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-slate-500">
          <ChevronDownIcon />
        </span>
      </button>

      {open ? (
        <div
          role="listbox"
          tabIndex={-1}
          ref={menuRef}
          className="absolute left-0 top-full z-20 mt-1 max-h-72 w-full overflow-auto rounded-md border border-slate-200 bg-white py-1 text-sm shadow-lg focus:outline-none"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              setOpen(false);
              return;
            }
            if (event.key === "ArrowDown") {
              event.preventDefault();
              moveActive(1);
              return;
            }
            if (event.key === "ArrowUp") {
              event.preventDefault();
              moveActive(-1);
              return;
            }
            if (event.key === "Home") {
              event.preventDefault();
              setActiveIndex(0);
              return;
            }
            if (event.key === "End") {
              event.preventDefault();
              setActiveIndex(options.length - 1);
              return;
            }
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              if (activeIndex >= 0) selectByIndex(activeIndex);
            }
          }}
        >
          {options.map((opt, index) => {
            const active = index === activeIndex;
            const selected = opt.value === value;
            return (
              <button
                key={`${opt.value}-${index}`}
                type="button"
                role="option"
                aria-selected={selected}
                disabled={opt.disabled}
                className={[
                  "flex w-full items-center justify-between gap-3 px-3 py-2 text-left",
                  opt.disabled ? "cursor-not-allowed opacity-50" : "hover:bg-slate-50",
                  active ? "bg-slate-100" : ""
                ].join(" ")}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => selectByIndex(index)}
              >
                <span className="truncate">{opt.label}</span>
                {selected ? <CheckIcon className="h-4 w-4 text-slate-900" /> : <span className="h-4 w-4" />}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

type SearchFormState = {
  transactionType: TransactionType;
  propertyType: PropertyType;
  city: "" | "Novi Sad" | "Belgrade";
  neighborhood: string;
  priceMin: string;
  priceMax: string;
  rentMin: string;
  rentMax: string;
  rentPeriod: "" | "monthly" | "daily";
  areaMin: string;
  areaMax: string;
  rooms: string[];
  registrationStatus: "" | "registered" | "notRegistered" | "inProcess" | "unknown";
  furnishing: "" | "empty" | "semiFurnished" | "furnished" | "unknown";
  heating: Array<"central" | "gas" | "electric" | "floor" | "district" | "other" | "unknown">;
  parkingHasParking: boolean | null;
  parkingHasGarage: boolean | null;
  parkingIncludedInPrice: boolean | null;
  parkingPriceMax: string;
  availabilityStatus: "" | "availableNow" | "availableFromDate" | "unknown";
  availabilityDate: string;
  advertiserType: Array<"agency" | "owner" | "investor">;
  mediaHasPhotos: boolean | null;
};

function parseIntOrUndefined(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  const parsed = Number.parseInt(trimmed, 10);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function buildSearchInput(state: SearchFormState) {
  const base: Record<string, unknown> = {
    transactionType: state.transactionType,
    propertyType: state.propertyType,
    sortBy: "recommended",
    limit: 30
  };

  if (state.city) {
    base.locations = [
      {
        city: state.city,
        neighborhood: state.neighborhood.trim() ? state.neighborhood.trim() : undefined
      }
    ];
  }

  const areaMin = parseIntOrUndefined(state.areaMin);
  const areaMax = parseIntOrUndefined(state.areaMax);
  if (typeof areaMin === "number" || typeof areaMax === "number") {
    base.area = { min: areaMin, max: areaMax };
  }

  if (state.rooms.length) {
    base.rooms = state.rooms;
  }

  if (state.registrationStatus) {
    base.registrationStatus = state.registrationStatus;
  }

  if (state.furnishing) {
    base.furnishing = state.furnishing;
  }

  if (state.heating.length) {
    base.heating = state.heating;
  }

  const parkingPriceMax = parseIntOrUndefined(state.parkingPriceMax);
  if (
    typeof state.parkingHasParking === "boolean" ||
    typeof state.parkingHasGarage === "boolean" ||
    typeof state.parkingIncludedInPrice === "boolean" ||
    typeof parkingPriceMax === "number"
  ) {
    base.parking = {
      hasParking: state.parkingHasParking ?? undefined,
      hasGarage: state.parkingHasGarage ?? undefined,
      includedInPrice: state.parkingIncludedInPrice ?? undefined,
      priceMax: parkingPriceMax
    };
  }

  if (state.availabilityStatus || state.availabilityDate.trim()) {
    base.availability = {
      status: state.availabilityStatus || undefined,
      availableFrom: state.availabilityDate.trim() ? state.availabilityDate.trim() : undefined
    };
  }

  if (state.advertiserType.length) {
    base.advertiserType = state.advertiserType;
  }

  const media: Record<string, boolean | undefined> = {};
  if (typeof state.mediaHasPhotos === "boolean") media.hasPhotos = state.mediaHasPhotos;
  if (Object.keys(media).length) {
    base.media = media;
  }

  if (state.transactionType === "sale") {
    const min = parseIntOrUndefined(state.priceMin);
    const max = parseIntOrUndefined(state.priceMax);
    if (typeof min === "number" || typeof max === "number") {
      base.price = { min, max, currency: "EUR" };
    }
  } else {
    const min = parseIntOrUndefined(state.rentMin);
    const max = parseIntOrUndefined(state.rentMax);
    const period = state.rentPeriod || undefined;
    if (typeof min === "number" || typeof max === "number" || period) {
      base.rent = { min, max, period };
    }
  }

  return base;
}

async function trpcQuery<TData>(path: string, input: unknown): Promise<TData> {
  const url = `/api/trpc/${path}?input=${encodeURIComponent(JSON.stringify(input))}`;
  const res = await fetch(url, { method: "GET" });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed (${res.status})`);
  }
  const json = (await res.json()) as { result?: { data?: TData } };
  if (!json.result) throw new Error("Invalid tRPC response");
  return json.result.data as TData;
}

function ToggleGroup<TValue extends string>({
  label,
  value,
  options,
  onChange
}: {
  label: string;
  value: TValue;
  options: Array<{ value: TValue; label: string }>;
  onChange: (next: TValue) => void;
}) {
  return (
    <div>
      <div className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className={[
                "rounded-md border px-3 py-1.5 text-sm font-medium transition",
                active
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
              ].join(" ")}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Field({
  label,
  children
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-2">{children}</div>
    </label>
  );
}

export function StructuredSearch({
  initialResults,
  initialPreCount
}: {
  initialResults: ListingCardDto[];
  initialPreCount: number;
}) {
  const defaultState: SearchFormState = {
    transactionType: "sale",
    propertyType: "apartment",
    city: "",
    neighborhood: "",
    priceMin: "",
    priceMax: "",
    rentMin: "",
    rentMax: "",
    rentPeriod: "monthly",
    areaMin: "",
    areaMax: "",
    rooms: [],
    registrationStatus: "",
    furnishing: "",
    heating: [],
    parkingHasParking: null,
    parkingHasGarage: null,
    parkingIncludedInPrice: null,
    parkingPriceMax: "",
    availabilityStatus: "",
    availabilityDate: "",
    advertiserType: [],
    mediaHasPhotos: null,
  };

  const [state, setState] = useState<SearchFormState>({
    ...defaultState
  });

  const [preCount, setPreCount] = useState<number>(initialPreCount);
  const [preCountPending, setPreCountPending] = useState(false);
  const [results, setResults] = useState<ListingCardDto[]>(initialResults);
  const [resultsPending, setResultsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const input = useMemo(() => buildSearchInput(state), [state]);
  const debounceRef = useRef<number | null>(null);
  const lastPreCountRequestId = useRef(0);

  useEffect(() => {
    window.clearTimeout(debounceRef.current ?? undefined);
    debounceRef.current = window.setTimeout(async () => {
      const requestId = (lastPreCountRequestId.current += 1);
      setPreCountPending(true);
      try {
        const count = await trpcQuery<number>("listings.preCount", input);
        if (requestId === lastPreCountRequestId.current) {
          setPreCount(count);
          setError(null);
        }
      } catch (err) {
        if (requestId === lastPreCountRequestId.current) {
          setError(err instanceof Error ? err.message : String(err));
        }
      } finally {
        if (requestId === lastPreCountRequestId.current) setPreCountPending(false);
      }
    }, 250);

    return () => {
      window.clearTimeout(debounceRef.current ?? undefined);
    };
  }, [input]);

  const roomOptions = useMemo(
    () => ["studio", "1", "1.5", "2", "2.5", "3", "3.5", "4", "4+"],
    []
  );

  const heatingOptions = useMemo(
    () => [
      { value: "central" as const, label: "Central" },
      { value: "gas" as const, label: "Gas" },
      { value: "electric" as const, label: "Electric" },
      { value: "floor" as const, label: "Underfloor" },
      { value: "district" as const, label: "District" },
      { value: "other" as const, label: "Other" },
      { value: "unknown" as const, label: "Unknown" }
    ],
    []
  );

  type Chip = { key: string; label: string; clear: () => void };

  const chips = useMemo<Chip[]>(() => {
    const items: Chip[] = [];

    if (state.city) {
      items.push({
        key: "city",
        label: `City: ${state.city}`,
        clear: () => setState((prev) => ({ ...prev, city: "", neighborhood: "" }))
      });
    }

    if (state.neighborhood.trim()) {
      items.push({
        key: "neighborhood",
        label: `Neighborhood: ${state.neighborhood.trim()}`,
        clear: () => setState((prev) => ({ ...prev, neighborhood: "" }))
      });
    }

    if (state.transactionType === "sale" && (state.priceMin.trim() || state.priceMax.trim())) {
      items.push({
        key: "price",
        label: `Price: ${state.priceMin.trim() || "Any"}–${state.priceMax.trim() || "Any"} €`,
        clear: () => setState((prev) => ({ ...prev, priceMin: "", priceMax: "" }))
      });
    }

    if (state.transactionType === "rent" && (state.rentMin.trim() || state.rentMax.trim() || state.rentPeriod)) {
      items.push({
        key: "rent",
        label: `Rent: ${state.rentMin.trim() || "Any"}–${state.rentMax.trim() || "Any"}${state.rentPeriod ? ` (${state.rentPeriod})` : ""}`,
        clear: () => setState((prev) => ({ ...prev, rentMin: "", rentMax: "", rentPeriod: "monthly" }))
      });
    }

    if (state.areaMin.trim() || state.areaMax.trim()) {
      items.push({
        key: "area",
        label: `Area: ${state.areaMin.trim() || "Any"}–${state.areaMax.trim() || "Any"} m²`,
        clear: () => setState((prev) => ({ ...prev, areaMin: "", areaMax: "" }))
      });
    }

    if (state.rooms.length) {
      items.push({
        key: "rooms",
        label: `Rooms: ${state.rooms.join(", ")}`,
        clear: () => setState((prev) => ({ ...prev, rooms: [] }))
      });
    }

    if (state.registrationStatus) {
      const label =
        state.registrationStatus === "notRegistered"
          ? "Not registered"
          : state.registrationStatus === "inProcess"
            ? "In process"
            : state.registrationStatus;
      items.push({
        key: "registration",
        label: `Registration: ${label}`,
        clear: () => setState((prev) => ({ ...prev, registrationStatus: "" }))
      });
    }

    if (state.furnishing) {
      items.push({
        key: "furnishing",
        label: `Furnishing: ${state.furnishing}`,
        clear: () => setState((prev) => ({ ...prev, furnishing: "" }))
      });
    }

    if (state.heating.length) {
      items.push({
        key: "heating",
        label: `Heating: ${state.heating.join(", ")}`,
        clear: () => setState((prev) => ({ ...prev, heating: [] }))
      });
    }

    if (
      typeof state.parkingHasParking === "boolean" ||
      typeof state.parkingHasGarage === "boolean" ||
      typeof state.parkingIncludedInPrice === "boolean" ||
      state.parkingPriceMax.trim()
    ) {
      const parts = [
        typeof state.parkingHasGarage === "boolean" ? (state.parkingHasGarage ? "Garage" : "No garage") : null,
        typeof state.parkingHasParking === "boolean" ? (state.parkingHasParking ? "Parking" : "No parking") : null,
        typeof state.parkingIncludedInPrice === "boolean"
          ? state.parkingIncludedInPrice
            ? "Included"
            : "Not included"
          : null,
        state.parkingPriceMax.trim() ? `≤ ${state.parkingPriceMax.trim()}` : null
      ].filter(Boolean);

      items.push({
        key: "parking",
        label: `Parking: ${parts.join(" · ") || "set"}`,
        clear: () =>
          setState((prev) => ({
            ...prev,
            parkingHasParking: null,
            parkingHasGarage: null,
            parkingIncludedInPrice: null,
            parkingPriceMax: ""
          }))
      });
    }

    if (state.availabilityStatus || state.availabilityDate.trim()) {
      const label =
        state.availabilityStatus === "availableNow"
          ? "Available"
          : state.availabilityStatus === "availableFromDate"
            ? "From date"
            : state.availabilityStatus || "Date set";
      items.push({
        key: "availability",
        label: `Availability: ${label}${state.availabilityDate.trim() ? ` (${state.availabilityDate.trim()})` : ""}`,
        clear: () => setState((prev) => ({ ...prev, availabilityStatus: "", availabilityDate: "" }))
      });
    }

    if (state.advertiserType.length) {
      items.push({
        key: "advertiser",
        label: `Advertiser: ${state.advertiserType.join(", ")}`,
        clear: () => setState((prev) => ({ ...prev, advertiserType: [] }))
      });
    }

    const mediaParts: string[] = [];
    if (typeof state.mediaHasPhotos === "boolean") mediaParts.push(state.mediaHasPhotos ? "Photos" : "No photos");
    if (mediaParts.length) {
      items.push({
        key: "media",
        label: `Media: ${mediaParts.join(" · ")}`,
        clear: () =>
          setState((prev) => ({
            ...prev,
            mediaHasPhotos: null,
          }))
      });
    }

    return items;
  }, [state]);

  async function runSearch() {
    setResultsPending(true);
    try {
      const next = await trpcQuery<ListingCardDto[]>("listings.search", input);
      setResults(next);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setResultsPending(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-balance text-2xl font-semibold tracking-tight">Real Estate Search</h1>
            <p className="mt-2 text-sm text-slate-600">
              Structured filters (Milestone 2). Semantic search and AI explanations arrive later.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void runSearch()}
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={resultsPending}
            >
              {preCountPending ? "Updating…" : `Show ${preCount.toLocaleString("en-US")} listings`}
            </button>
            <div className="text-sm text-slate-600">{results.length} shown</div>
          </div>
        </div>

        {error ? (
          <div className="mt-4 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
            {error}
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {chips.length ? (
            <>
              <div className="text-xs font-medium uppercase tracking-wide text-slate-500">Active filters</div>
              {chips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.clear}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700 hover:bg-slate-50"
                  title="Remove filter"
                >
                  {chip.label} <span className="ml-1 text-slate-500">×</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => setState(defaultState)}
                className="ml-auto text-sm text-slate-600 underline-offset-2 hover:text-slate-900 hover:underline"
              >
                Reset all
              </button>
            </>
          ) : (
            <div className="text-sm text-slate-600">
              No active filters.{" "}
              <button
                type="button"
                onClick={() => setState(defaultState)}
                className="text-slate-600 underline-offset-2 hover:text-slate-900 hover:underline"
              >
                Reset all
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <ToggleGroup<TransactionType>
            label="Transaction"
            value={state.transactionType}
            options={[
              { value: "sale", label: "For sale" },
              { value: "rent", label: "For rent" }
            ]}
            onChange={(next) =>
              setState((prev) => ({
                ...prev,
                transactionType: next,
                priceMin: "",
                priceMax: "",
                rentMin: "",
                rentMax: "",
                rentPeriod: "monthly"
              }))
            }
          />

          <Field label="Property type">
            <Select
              value={state.propertyType}
              onValueChange={(next) =>
                setState((prev) => ({
                  ...prev,
                  propertyType: next as PropertyType
                }))
              }
            >
              <option value="apartment">Apartments</option>
              <option value="house">Houses</option>
              <option value="office">Commercial</option>
              <option value="land">Land</option>
              <option value="garageParking">Garages / parking</option>
            </Select>
          </Field>

          <Field label="City">
            <Select
              value={state.city}
              onValueChange={(next) =>
                setState((prev) => ({
                  ...prev,
                  city: next as SearchFormState["city"]
                }))
              }
            >
              <option value="">Any</option>
              <option value="Novi Sad">Novi Sad</option>
              <option value="Belgrade">Belgrade</option>
            </Select>
          </Field>

          <Field label="Neighborhood (optional)">
            <input
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
              value={state.neighborhood}
              onChange={(event) => setState((prev) => ({ ...prev, neighborhood: event.target.value }))}
              placeholder="e.g. Vračar"
            />
          </Field>

          {state.transactionType === "sale" ? (
            <div className="grid grid-cols-2 gap-4">
              <Field label="Price min (€)">
                <input
                  inputMode="numeric"
                  className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                  value={state.priceMin}
                  onChange={(event) => setState((prev) => ({ ...prev, priceMin: event.target.value }))}
                  placeholder="From"
                />
              </Field>
              <Field label="Price max (€)">
                <input
                  inputMode="numeric"
                  className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                  value={state.priceMax}
                  onChange={(event) => setState((prev) => ({ ...prev, priceMax: event.target.value }))}
                  placeholder="Up to"
                />
              </Field>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <Field label="Rent min">
                <input
                  inputMode="numeric"
                  className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                  value={state.rentMin}
                  onChange={(event) => setState((prev) => ({ ...prev, rentMin: event.target.value }))}
                  placeholder="From"
                />
              </Field>
              <Field label="Rent max">
                <input
                  inputMode="numeric"
                  className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                  value={state.rentMax}
                  onChange={(event) => setState((prev) => ({ ...prev, rentMax: event.target.value }))}
                  placeholder="Up to"
                />
              </Field>
              <Field label="Rent period">
                <Select
                  value={state.rentPeriod}
                  onValueChange={(next) =>
                    setState((prev) => ({
                      ...prev,
                      rentPeriod: next as SearchFormState["rentPeriod"]
                    }))
                  }
                >
                  <option value="monthly">Monthly</option>
                  <option value="daily">Daily rental</option>
                </Select>
              </Field>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <Field label="Area min (m²)">
              <input
                inputMode="numeric"
                className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                value={state.areaMin}
                onChange={(event) => setState((prev) => ({ ...prev, areaMin: event.target.value }))}
                placeholder="From"
              />
            </Field>
            <Field label="Area max (m²)">
              <input
                inputMode="numeric"
                className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                value={state.areaMax}
                onChange={(event) => setState((prev) => ({ ...prev, areaMax: event.target.value }))}
                placeholder="Up to"
              />
            </Field>
          </div>

          <div className="md:col-span-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">Rooms</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {roomOptions.map((room) => {
                const checked = state.rooms.includes(room);
                return (
                  <button
                    key={room}
                    type="button"
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        rooms: checked ? prev.rooms.filter((item) => item !== room) : [...prev.rooms, room]
                      }))
                    }
                    className={[
                      "rounded-full border px-3 py-1 text-sm transition",
                      checked
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
                    ].join(" ")}
                  >
                    {room === "studio" ? "Studio" : room === "4+" ? "4+" : room}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 rounded-md border border-slate-200 bg-slate-50 px-3 py-2">
          <div className="text-sm font-medium text-slate-700">Advanced filters</div>
          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            className="text-sm text-slate-700 underline-offset-2 hover:text-slate-900 hover:underline"
          >
            {showAdvanced ? "Hide" : "Show"}
          </button>
        </div>

        {showAdvanced ? (
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Field label="Registration status">
              <Select
                value={state.registrationStatus}
                onValueChange={(next) =>
                  setState((prev) => ({
                    ...prev,
                    registrationStatus: next as SearchFormState["registrationStatus"]
                  }))
                }
              >
                <option value="">Any</option>
                <option value="registered">Registered</option>
                <option value="notRegistered">Not registered</option>
                <option value="inProcess">Registration in progress</option>
                <option value="unknown">Unknown</option>
              </Select>
            </Field>

            <Field label="Furnishing">
              <Select
                value={state.furnishing}
                onValueChange={(next) =>
                  setState((prev) => ({
                    ...prev,
                    furnishing: next as SearchFormState["furnishing"]
                  }))
                }
              >
                <option value="">Any</option>
                <option value="empty">Empty</option>
                <option value="semiFurnished">Semi-furnished</option>
                <option value="furnished">Furnished</option>
                <option value="unknown">Unknown</option>
              </Select>
            </Field>

            <div className="md:col-span-2">
              <div className="text-xs font-medium uppercase tracking-wide text-slate-500">Heating</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {heatingOptions.map((option) => {
                  const selected = state.heating.includes(option.value);
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          heating: selected
                            ? prev.heating.filter((item) => item !== option.value)
                            : [...prev.heating, option.value]
                        }))
                      }
                      className={[
                        "rounded-full border px-3 py-1 text-sm transition",
                        selected
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
                      ].join(" ")}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:col-span-2 md:grid-cols-4">
              <Field label="Parking">
                <Select
                  value={state.parkingHasParking === null ? "" : state.parkingHasParking ? "yes" : "no"}
                  onValueChange={(next) =>
                    setState((prev) => ({
                      ...prev,
                      parkingHasParking: next === "" ? null : next === "yes"
                    }))
                  }
                >
                  <option value="">Any</option>
                  <option value="yes">Has parking</option>
                  <option value="no">No parking</option>
                </Select>
              </Field>

              <Field label="Garage">
                <Select
                  value={state.parkingHasGarage === null ? "" : state.parkingHasGarage ? "yes" : "no"}
                  onValueChange={(next) =>
                    setState((prev) => ({
                      ...prev,
                      parkingHasGarage: next === "" ? null : next === "yes"
                    }))
                  }
                >
                  <option value="">Any</option>
                  <option value="yes">Has garage</option>
                  <option value="no">No garage</option>
                </Select>
              </Field>

              <Field label="Included">
                <Select
                  value={
                    state.parkingIncludedInPrice === null
                      ? ""
                      : state.parkingIncludedInPrice
                        ? "yes"
                        : "no"
                  }
                  onValueChange={(next) =>
                    setState((prev) => ({
                      ...prev,
                      parkingIncludedInPrice: next === "" ? null : next === "yes"
                    }))
                  }
                >
                  <option value="">Any</option>
                  <option value="yes">Included</option>
                  <option value="no">Not included</option>
                </Select>
              </Field>

              <Field label="Price max">
                <input
                  inputMode="numeric"
                  className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                  value={state.parkingPriceMax}
                  onChange={(event) => setState((prev) => ({ ...prev, parkingPriceMax: event.target.value }))}
                  placeholder="≤"
                />
              </Field>
            </div>

            <div className="grid grid-cols-1 gap-4 md:col-span-2 md:grid-cols-2">
              <Field label="Availability">
                <Select
                  value={state.availabilityStatus}
                  onValueChange={(next) =>
                    setState((prev) => ({
                      ...prev,
                      availabilityStatus: next as SearchFormState["availabilityStatus"]
                    }))
                  }
                >
                  <option value="">Any</option>
                  <option value="availableNow">Available</option>
                  <option value="availableFromDate">Available from date</option>
                  <option value="unknown">Unknown</option>
                </Select>
              </Field>

              <Field label="Available from (date)">
                <input
                  type="date"
                  className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                  value={state.availabilityDate}
                  onChange={(event) => setState((prev) => ({ ...prev, availabilityDate: event.target.value }))}
                />
              </Field>
            </div>

            <div className="md:col-span-2">
              <div className="text-xs font-medium uppercase tracking-wide text-slate-500">Advertiser</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {(["agency", "owner", "investor"] as const).map((value) => {
                  const selected = state.advertiserType.includes(value);
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          advertiserType: selected
                            ? prev.advertiserType.filter((item) => item !== value)
                            : [...prev.advertiserType, value]
                        }))
                      }
                      className={[
                        "rounded-full border px-3 py-1 text-sm transition",
                        selected
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
                      ].join(" ")}
                    >
                      {value === "agency" ? "Agency" : value === "owner" ? "Owner" : "Investor"}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="text-xs font-medium uppercase tracking-wide text-slate-500">Media</div>
              <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Photos">
                  <Select
                    value={state.mediaHasPhotos === null ? "" : state.mediaHasPhotos ? "yes" : "no"}
                    onValueChange={(next) =>
                      setState((prev) => ({
                        ...prev,
                        mediaHasPhotos: next === "" ? null : next === "yes"
                      }))
                    }
                  >
                    <option value="">Any</option>
                    <option value="yes">Has photos</option>
                    <option value="no">No photos</option>
                  </Select>
                </Field>
              </div>
              <div className="mt-2 text-xs text-slate-500">
                Tip: “Has photos” will filter out listings without images; some seeded listings intentionally have none.
              </div>
            </div>
          </div>
        ) : null}
      </section>

      <section className="grid grid-cols-1 gap-4">
        {results.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </section>
    </div>
  );
}
