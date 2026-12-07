"use client";

/* eslint-disable react-hooks/set-state-in-effect -- browser storage hydration is an external-system synchronization */

import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileAudio,
  FileText,
  Headphones,
  MoreVertical,
  Pencil,
  Play,
  Plus,
  Radio,
  Search,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import toast from "react-hot-toast";

import type {
  AudioPublicationStatus,
  ManagedAudio,
} from "@/types/audio-management/audio-management.type";
import {
  deleteStoredAudio,
  loadManagedAudio,
  saveManagedAudio,
} from "@/utils/audio-management-storage";

type StatusFilter = "all" | AudioPublicationStatus;
type VisibilityFilter = "all" | "public" | "private";

const formatDuration = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  percentage?: string;
}

function StatCard({ icon, label, value, percentage }: StatCardProps) {
  return (
    <article className="flex items-center gap-4 rounded-2xl border border-[#DEEADE] bg-white p-4 shadow-[0_8px_25px_rgba(15,70,24,0.04)]">
      <div className="grid size-12 shrink-0 place-items-center rounded-full bg-[#EAF8E8] text-[#07931B]">{icon}</div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-[#303630]">{label}</p>
        <p className="text-2xl font-black text-black">{value}</p>
      </div>
      {percentage && <span className="ml-auto rounded-full bg-[#E4F9E0] px-3 py-1 text-sm font-extrabold text-[#07931B]">{percentage}</span>}
    </article>
  );
}

export function AudioManagementList() {
  const [records, setRecords] = useState<ManagedAudio[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [visibility, setVisibility] = useState<VisibilityFilter>("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [menuPosition, setMenuPosition] = useState({ left: 0, top: 0 });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  useEffect(() => {
    setRecords(loadManagedAudio());
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return records.filter((record) => {
      const matchesQuery = !normalized || [record.title, record.bengaliTitle, record.description].some((value) => value.toLowerCase().includes(normalized));
      const matchesStatus = status === "all" || record.status === status;
      const matchesVisibility = visibility === "all" || (visibility === "public" ? record.isPublic : !record.isPublic);
      return matchesQuery && matchesStatus && matchesVisibility;
    });
  }, [query, records, status, visibility]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visibleRecords = filtered.slice((page - 1) * pageSize, page * pageSize);
  const published = records.filter((record) => record.status === "published").length;
  const drafts = records.length - published;
  const publicCount = records.filter((record) => record.isPublic).length;
  const percent = (value: number) => records.length ? `${((value / records.length) * 100).toFixed(1)}%` : "0%";

  const commit = (next: ManagedAudio[]) => {
    setRecords(next);
    saveManagedAudio(next);
  };

  const updateRecord = (id: string, changes: Partial<ManagedAudio>) => {
    commit(records.map((record) => {
      if (record.id !== id) return record;
      const next = { ...record, ...changes, updatedAt: new Date().toISOString() };
      return next.status === "draft" ? { ...next, isPublic: false } : next;
    }));
  };

  const deleteRecords = async (ids: string[]) => {
    if (!window.confirm(`Delete ${ids.length === 1 ? "this audio" : `${ids.length} audio items`}?`)) return;
    await Promise.all(ids.map((id) => deleteStoredAudio(id)));
    commit(records.filter((record) => !ids.includes(record.id)));
    setSelected(new Set());
    setOpenMenu(null);
    toast.success(ids.length === 1 ? "Audio deleted." : `${ids.length} audio items deleted.`);
  };

  const bulkStatus = (nextStatus: AudioPublicationStatus) => {
    const now = new Date().toISOString();
    commit(records.map((record) => selected.has(record.id) ? {
      ...record,
      status: nextStatus,
      isPublic: nextStatus === "draft" ? false : record.isPublic,
      updatedAt: now,
    } : record));
    toast.success(`Selected audio marked as ${nextStatus}.`);
  };

  const toggleSelection = (id: string) => {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allVisibleSelected = visibleRecords.length > 0 && visibleRecords.every((record) => selected.has(record.id));

  return (
    <div className="mx-auto max-w-[1500px]">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-[#6C746E]">
        <Link className="hover:text-[#07821A]" href="/admin/dashboard">Home</Link>
        <ChevronRight size={14} /> <span>Academy</span> <ChevronRight size={14} />
        <span className="font-bold text-[#1A261D]">Audio Management</span>
      </nav>

      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Headphones className="text-[#063B1D]" size={34} />
            <h1 className="text-3xl font-black tracking-[-0.035em] text-[#09150C]">Audio List</h1>
          </div>
          <p className="mt-1 text-[#4E5751]">Manage lesson audio, transcripts and translations.</p>
        </div>
        <Link className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0BA226] to-[#098016] px-6 font-extrabold text-white shadow-lg transition hover:-translate-y-0.5" href="/admin/audio-management/new">
          <Plus size={23} /> Add Audio
        </Link>
      </header>

      <section className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={<Headphones />} label="Total Audio" value={records.length} />
        <StatCard icon={<CheckCircle2 />} label="Published" percentage={percent(published)} value={published} />
        <StatCard icon={<FileText />} label="Draft" percentage={percent(drafts)} value={drafts} />
        <StatCard icon={<Radio />} label="Public Audio" percentage={percent(publicCount)} value={publicCount} />
      </section>

      <section className="mt-6 overflow-hidden rounded-2xl border border-[#DDEBDD] bg-white shadow-[0_12px_40px_rgba(18,72,25,0.05)]">
        <div className="grid gap-3 p-4 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <label className="flex h-12 items-center gap-3 rounded-xl border border-[#CDD7CF] px-4 focus-within:border-[#07931B]">
            <Search size={20} />
            <input className="min-w-0 flex-1 border-0 bg-transparent outline-none" onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Search audio by title or keyword..." value={query} />
          </label>
          <select className="h-12 rounded-xl border border-[#CDD7CF] bg-white px-4 font-semibold outline-none focus:border-[#07931B]" onChange={(event) => { setStatus(event.target.value as StatusFilter); setPage(1); }} value={status}>
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
          <select className="h-12 rounded-xl border border-[#CDD7CF] bg-white px-4 font-semibold outline-none focus:border-[#07931B]" onChange={(event) => { setVisibility(event.target.value as VisibilityFilter); setPage(1); }} value={visibility}>
            <option value="all">All Visibility</option>
            <option value="public">Public Audio (On)</option>
            <option value="private">Private Audio (Off)</option>
          </select>
        </div>

        <div className="overflow-x-auto px-4">
          <table className="w-full min-w-[1050px] border-collapse text-left text-sm">
            <thead className="bg-[#F0F8EF] text-[#142017]">
              <tr>
                <th className="rounded-l-xl p-3"><input aria-label="Select all visible audio" checked={allVisibleSelected} onChange={() => {
                  setSelected((current) => {
                    const next = new Set(current);
                    visibleRecords.forEach((record) => allVisibleSelected ? next.delete(record.id) : next.add(record.id));
                    return next;
                  });
                }} type="checkbox" /></th>
                <th className="p-3">#</th><th className="p-3">Audio Title</th><th className="p-3">Duration</th><th className="p-3">Status</th><th className="p-3">Public Audio</th><th className="p-3">Last Updated</th><th className="rounded-r-xl p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleRecords.map((record, index) => (
                <tr className="border-b border-[#E7EDE8] last:border-0" key={record.id}>
                  <td className="p-3"><input aria-label={`Select ${record.title}`} checked={selected.has(record.id)} onChange={() => toggleSelection(record.id)} type="checkbox" /></td>
                  <td className="p-3 font-bold">{(page - 1) * pageSize + index + 1}</td>
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#E7F8E5] text-[#07931B]"><Headphones size={20} /></div>
                      <div><p className="font-extrabold text-[#152018]">{record.title}</p><p className="text-[#4E5751]">{record.bengaliTitle}</p></div>
                    </div>
                  </td>
                  <td className="p-3"><span className="inline-flex items-center gap-2 font-semibold"><Play className="text-[#07931B]" size={18} /> {formatDuration(record.durationSeconds)}</span></td>
                  <td className="p-3"><span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-bold ${record.status === "published" ? "bg-[#E5F8E3] text-[#09821B]" : "bg-[#FFF3D9] text-[#B36B00]"}`}><span className={`size-2 rounded-full ${record.status === "published" ? "bg-[#0AA321]" : "bg-[#F2A000]"}`} />{record.status === "published" ? "Published" : "Draft"}</span></td>
                  <td className="p-3">
                    <button
                      aria-label={record.status === "draft" ? `${record.title} is private while in draft` : `Make ${record.title} ${record.isPublic ? "private" : "public"}`}
                      aria-pressed={record.status === "published" && record.isPublic}
                      className={`relative h-7 w-12 rounded-full transition ${record.status === "published" && record.isPublic ? "bg-[#07931B]" : "bg-[#D3D7D4]"} disabled:cursor-not-allowed disabled:opacity-65`}
                      disabled={record.status === "draft"}
                      onClick={() => updateRecord(record.id, { isPublic: !record.isPublic })}
                      title={record.status === "draft" ? "Publish this audio before making it public" : undefined}
                      type="button"
                    >
                      <span className={`absolute top-1 size-5 rounded-full bg-white shadow transition ${record.status === "published" && record.isPublic ? "left-6" : "left-1"}`} />
                    </button>
                  </td>
                  <td className="p-3"><p className="font-semibold">{formatDate(record.updatedAt)}</p><p className="text-[#737B75]">by Admin</p></td>
                  <td className="relative p-3">
                    <div className="flex justify-end gap-2">
                      <Link aria-label={`Edit ${record.title}`} className="inline-flex items-center gap-1 rounded-lg border border-[#BDD7BF] px-3 py-2 font-bold text-[#087C22] hover:bg-[#EFF8EF]" href={`/admin/audio-management/${record.slug}/edit`}><Pencil size={16} /> Edit</Link>
                      <button
                        aria-label={`More actions for ${record.title}`}
                        className="grid size-9 place-items-center rounded-lg hover:bg-[#EEF4EE]"
                        onClick={(event) => {
                          if (openMenu === record.id) {
                            setOpenMenu(null);
                            return;
                          }

                          const trigger = event.currentTarget.getBoundingClientRect();
                          const menuWidth = 176;
                          const menuHeight = 148;
                          const gap = 8;
                          const hasRoomBelow = window.innerHeight - trigger.bottom >= menuHeight + gap;

                          setMenuPosition({
                            left: Math.max(gap, Math.min(trigger.right - menuWidth, window.innerWidth - menuWidth - gap)),
                            top: hasRoomBelow
                              ? trigger.bottom + gap
                              : Math.max(gap, trigger.top - menuHeight - gap),
                          });
                          setOpenMenu(record.id);
                        }}
                        type="button"
                      >
                        <MoreVertical size={20} />
                      </button>
                    </div>
                    {openMenu === record.id && createPortal(
                      <div
                        className="fixed z-[100] w-44 rounded-xl border border-[#DCE7DD] bg-white p-2 shadow-xl"
                        style={{ left: menuPosition.left, top: menuPosition.top }}
                      >
                        <button
                          aria-pressed={record.status === "published"}
                          className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-semibold transition ${record.status === "published" ? "bg-[#E5F8E3] text-[#087C22]" : "hover:bg-[#EFF8EF]"}`}
                          onClick={() => {
                            updateRecord(record.id, { status: "published" });
                            setOpenMenu(null);
                          }}
                          type="button"
                        >
                          <Play size={17} /> Publish
                        </button>
                        <button
                          aria-pressed={record.status === "draft"}
                          className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-semibold transition ${record.status === "draft" ? "bg-[#FFF3D9] text-[#9A5A00]" : "hover:bg-[#EFF8EF]"}`}
                          onClick={() => {
                            updateRecord(record.id, { status: "draft", isPublic: false });
                            setOpenMenu(null);
                          }}
                          type="button"
                        >
                          <FileAudio size={17} /> Save as Draft
                        </button>
                        <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-semibold text-red-600 hover:bg-red-50" onClick={() => void deleteRecords([record.id])} type="button"><Trash2 size={17} /> Delete</button>
                      </div>,
                      document.body,
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {visibleRecords.length === 0 && <div className="py-16 text-center text-[#68716D]">No audio matches these filters.</div>}
        </div>

        <div className="m-4 flex flex-col gap-4 rounded-xl bg-[#F1FAF0] p-3 lg:flex-row lg:items-center">
          <p className="font-extrabold">{selected.size} selected</p>
          <div className="flex flex-wrap gap-2 lg:ml-auto">
            <button className="inline-flex items-center gap-2 rounded-xl border border-[#9EDBA4] px-4 py-2 font-bold text-[#087C22] disabled:opacity-40" disabled={!selected.size} onClick={() => bulkStatus("published")} type="button"><Play size={17} /> Publish</button>
            <button className="inline-flex items-center gap-2 rounded-xl border border-[#BFCBC1] px-4 py-2 font-bold disabled:opacity-40" disabled={!selected.size} onClick={() => bulkStatus("draft")} type="button"><Pencil size={17} /> Draft</button>
            <button className="inline-flex items-center gap-2 rounded-xl border border-red-300 px-4 py-2 font-bold text-red-600 disabled:opacity-40" disabled={!selected.size} onClick={() => void deleteRecords(Array.from(selected))} type="button"><Trash2 size={17} /> Delete</button>
          </div>
        </div>

        <footer className="flex flex-col gap-4 border-t border-[#E4EBE5] p-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex items-center gap-2 text-sm">Rows per page:
            <select className="rounded-lg border border-[#CFD8D0] px-3 py-2" onChange={(event) => { setPageSize(Number(event.target.value)); setPage(1); }} value={pageSize}><option value={5}>5</option><option value={10}>10</option></select>
          </label>
          <p className="text-sm font-semibold">{filtered.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filtered.length)} of {filtered.length}</p>
          <div className="flex items-center gap-2">
            <button aria-label="Previous page" className="grid size-9 place-items-center rounded-full hover:bg-[#EEF7ED] disabled:opacity-30" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))} type="button"><ChevronLeft /></button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).slice(0, 5).map((number) => <button className={`grid size-9 place-items-center rounded-full font-bold ${page === number ? "bg-[#07931B] text-white" : "hover:bg-[#EEF7ED]"}`} key={number} onClick={() => setPage(number)} type="button">{number}</button>)}
            <button aria-label="Next page" className="grid size-9 place-items-center rounded-full hover:bg-[#EEF7ED] disabled:opacity-30" disabled={page === totalPages} onClick={() => setPage((current) => Math.min(totalPages, current + 1))} type="button"><ChevronRight /></button>
          </div>
        </footer>
      </section>
    </div>
  );
}
