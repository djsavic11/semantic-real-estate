"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { ListingCard } from "@/components/listings/ListingCard";
import type { ListingCardDto } from "@/server/services/listingsService";

type TransactionType = "sale" | "rent";
type PropertyType = "apartment" | "house" | "office" | "land" | "garageParking";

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
  const [state, setState] = useState<SearchFormState>({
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
    rooms: []
  });

  const [preCount, setPreCount] = useState<number>(initialPreCount);
  const [preCountPending, setPreCountPending] = useState(false);
  const [results, setResults] = useState<ListingCardDto[]>(initialResults);
  const [resultsPending, setResultsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
            <h1 className="text-balance text-2xl font-semibold tracking-tight">
              AI Real Estate Semantic Search
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Structured search (Milestone 2). Results update only when you click search.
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
            <select
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
              value={state.propertyType}
              onChange={(event) =>
                setState((prev) => ({
                  ...prev,
                  propertyType: event.target.value as PropertyType
                }))
              }
            >
              <option value="apartment">Apartments</option>
              <option value="house">Houses</option>
              <option value="office">Commercial</option>
              <option value="land">Land</option>
              <option value="garageParking">Garages / parking</option>
            </select>
          </Field>

          <Field label="City">
            <select
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
              value={state.city}
              onChange={(event) =>
                setState((prev) => ({
                  ...prev,
                  city: event.target.value as SearchFormState["city"]
                }))
              }
            >
              <option value="">Any</option>
              <option value="Novi Sad">Novi Sad</option>
              <option value="Belgrade">Belgrade</option>
            </select>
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
                <select
                  className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                  value={state.rentPeriod}
                  onChange={(event) => setState((prev) => ({ ...prev, rentPeriod: event.target.value as SearchFormState["rentPeriod"] }))}
                >
                  <option value="monthly">Monthly</option>
                  <option value="daily">Daily rental</option>
                </select>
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
      </section>

      <section className="grid grid-cols-1 gap-4">
        {results.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </section>
    </div>
  );
}

