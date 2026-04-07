"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Label } from "@/components/ui/label";
import { Search, Users, Calendar, Clock, Filter } from "lucide-react";
import {
  reservations as mockReservations,
  type Reservation,
} from "@/data/mock-data";

const STATUS_CONFIG: Record<
  string,
  { label: string; className: string }
> = {
  pending: {
    label: "Pending",
    className: "bg-yellow-100 text-yellow-800 border-yellow-200",
  },
  confirmed: {
    label: "Confirmed",
    className: "bg-green-100 text-green-800 border-green-200",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-red-100 text-red-800 border-red-200",
  },
  completed: {
    label: "Completed",
    className: "bg-blue-100 text-blue-800 border-blue-200",
  },
  no_show: {
    label: "No Show",
    className: "bg-gray-100 text-gray-600 border-gray-200",
  },
};

const STATUS_OPTIONS = Object.entries(STATUS_CONFIG).map(([v, c]) => ({
  value: v,
  label: c.label,
}));

export default function AdminReservationsPage() {
  const [reservations, setReservations] =
    useState<Reservation[]>(mockReservations);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState<Reservation | null>(null);
  const [notes, setNotes] = useState("");

  const todayStr = format(new Date(), "yyyy-MM-dd");
  const stats = [
    { label: "Total Reservations", value: reservations.length },
    {
      label: "Today",
      value: reservations.filter((r) => r.date === todayStr).length,
    },
    {
      label: "Pending",
      value: reservations.filter((r) => r.status === "pending").length,
    },
    {
      label: "Confirmed",
      value: reservations.filter((r) => r.status === "confirmed").length,
    },
  ];

  const filtered = reservations.filter((r) => {
    const matchSearch =
      !search ||
      `${r.first_name} ${r.last_name} ${r.email} ${r.phone}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const matchStatus =
      statusFilter === "all" || r.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const updateReservation = (
    id: string,
    data: Partial<Reservation>
  ) => {
    setReservations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...data } : r))
    );
    if (selected?.id === id) {
      setSelected((prev) => (prev ? { ...prev, ...data } : null));
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-8">
          <p className="font-body text-sm uppercase tracking-wider text-muted-foreground mb-1">
            Admin Panel
          </p>
          <h1 className="font-heading text-4xl font-bold text-foreground">
            Reservations
          </h1>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-card border border-border rounded-sm p-5"
            >
              <p className="font-body text-xs uppercase tracking-wider text-muted-foreground">
                {s.label}
              </p>
              <p className="font-heading text-3xl font-bold text-primary mt-1">
                {s.value}
              </p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              placeholder="Search by name, email or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 font-body text-sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter
              size={15}
              className="text-muted-foreground shrink-0"
            />
            <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? "all")}>
              <SelectTrigger className="w-40 font-body text-sm">
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="font-body text-sm">
                  All Statuses
                </SelectItem>
                {STATUS_OPTIONS.map((o) => (
                  <SelectItem
                    key={o.value}
                    value={o.value}
                    className="font-body text-sm"
                  >
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Table */}
        <div className="border border-border rounded-sm overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-secondary/50">
                <TableHead className="font-body text-xs uppercase tracking-wider">
                  Guest
                </TableHead>
                <TableHead className="font-body text-xs uppercase tracking-wider">
                  Date & Time
                </TableHead>
                <TableHead className="font-body text-xs uppercase tracking-wider">
                  Party
                </TableHead>
                <TableHead className="font-body text-xs uppercase tracking-wider">
                  Occasion
                </TableHead>
                <TableHead className="font-body text-xs uppercase tracking-wider">
                  Status
                </TableHead>
                <TableHead className="font-body text-xs uppercase tracking-wider">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-12 font-body text-muted-foreground"
                  >
                    No reservations found.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((r) => {
                  const sc =
                    STATUS_CONFIG[r.status] || STATUS_CONFIG.pending;
                  return (
                    <TableRow
                      key={r.id}
                      className="hover:bg-secondary/30 transition-colors"
                    >
                      <TableCell>
                        <div>
                          <p className="font-body text-sm font-semibold text-foreground">
                            {r.first_name} {r.last_name}
                          </p>
                          <p className="font-body text-xs text-muted-foreground">
                            {r.email}
                          </p>
                          <p className="font-body text-xs text-muted-foreground">
                            {r.phone}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 font-body text-sm">
                            <Calendar
                              size={13}
                              className="text-muted-foreground"
                            />
                            {r.date
                              ? format(
                                  new Date(r.date + "T12:00:00"),
                                  "MMM d, yyyy"
                                )
                              : "\u2014"}
                          </div>
                          <div className="flex items-center gap-1.5 font-body text-xs text-muted-foreground">
                            <Clock
                              size={12}
                              className="text-muted-foreground"
                            />
                            {r.time}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5 font-body text-sm">
                          <Users
                            size={13}
                            className="text-muted-foreground"
                          />
                          {r.party_size}
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-body text-sm capitalize text-muted-foreground">
                          {r.occasion === "none" || !r.occasion
                            ? "\u2014"
                            : r.occasion.replace("_", " ")}
                        </p>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`${sc.className} font-body text-xs`}
                        >
                          {sc.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="outline"
                          className="font-body text-xs"
                          onClick={() => {
                            setSelected(r);
                            setNotes(r.notes || "");
                          }}
                        >
                          Manage
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
        <p className="font-body text-xs text-muted-foreground mt-3">
          {filtered.length} reservation
          {filtered.length !== 1 ? "s" : ""} shown
        </p>
      </div>

      {/* Detail Dialog */}
      <Dialog
        open={!!selected}
        onOpenChange={() => setSelected(null)}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl">
              {selected?.first_name} {selected?.last_name}
            </DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-5 mt-2">
              {/* Info */}
              <div className="bg-secondary/50 rounded-sm p-4 grid grid-cols-2 gap-y-2 text-sm font-body">
                <span className="text-muted-foreground">Email</span>
                <span>{selected.email}</span>
                <span className="text-muted-foreground">Phone</span>
                <span>{selected.phone}</span>
                <span className="text-muted-foreground">Date</span>
                <span>
                  {selected.date
                    ? format(
                        new Date(selected.date + "T12:00:00"),
                        "MMMM d, yyyy"
                      )
                    : "\u2014"}
                </span>
                <span className="text-muted-foreground">Time</span>
                <span>{selected.time}</span>
                <span className="text-muted-foreground">Party Size</span>
                <span>
                  {selected.party_size} guest
                  {selected.party_size > 1 ? "s" : ""}
                </span>
                {selected.occasion &&
                  selected.occasion !== "none" && (
                    <>
                      <span className="text-muted-foreground">
                        Occasion
                      </span>
                      <span className="capitalize">
                        {selected.occasion.replace("_", " ")}
                      </span>
                    </>
                  )}
              </div>

              {selected.special_requests && (
                <div>
                  <Label className="font-body text-xs uppercase tracking-wider text-muted-foreground mb-2 block">
                    Special Requests
                  </Label>
                  <p className="font-body text-sm bg-secondary/40 rounded-sm p-3 text-foreground">
                    {selected.special_requests}
                  </p>
                </div>
              )}

              {/* Status Update */}
              <div>
                <Label className="font-body text-sm mb-2 block font-semibold">
                  Update Status
                </Label>
                <div className="flex flex-wrap gap-2">
                  {STATUS_OPTIONS.map((o) => {
                    const sc = STATUS_CONFIG[o.value];
                    return (
                      <button
                        key={o.value}
                        onClick={() =>
                          updateReservation(selected.id, {
                            status: o.value as Reservation["status"],
                          })
                        }
                        disabled={selected.status === o.value}
                        className={`px-3 py-1.5 rounded-sm border text-xs font-body font-medium transition-all ${
                          selected.status === o.value
                            ? `${sc.className} opacity-100 cursor-default`
                            : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                        }`}
                      >
                        {o.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Notes */}
              <div>
                <Label className="font-body text-sm mb-2 block font-semibold">
                  Internal Notes
                </Label>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add private notes visible only to staff..."
                  className="font-body text-sm resize-none h-24"
                />
                <Button
                  size="sm"
                  className="mt-2 font-body text-xs uppercase tracking-wide"
                  onClick={() =>
                    updateReservation(selected.id, { notes })
                  }
                >
                  Save Notes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
