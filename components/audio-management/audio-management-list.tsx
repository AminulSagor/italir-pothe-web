"use client";

import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileAudio,
  FileText,
  Folder,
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
import { type FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import toast from "react-hot-toast";

import type {
  AudioPublicationStatus,
  ManagedAudio,
} from "@/types/audio-management/audio-management.type";
import {
  bulkUpdateAudioLessonStatus,
  createAudioGroup,
  deleteAudioLessons,
  listAudioLessons,
  updateAudioLessonStatus,
} from "@/service/audio-management/audio-management.service";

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
  const groupDialogRef = useRef<HTMLDialogElement>(null);
  const listRequest = useRef(0);
  const [records, setRecords] = useState<ManagedAudio[]>([]);
  const [query, setQuery] = useState("");
  const [groupName, setGroupName] = useState("");
  const [groupNames, setGroupNames] = useState<string[]>([]);
  const [newGroupName, setNewGroupName] = useState("");
  const [groupError, setGroupError] = useState("");
  const [isCreatingGroup, setIsCreatingGroup] = useState(false);
  const [status, setStatus] = useState<StatusFilter>("all");
  const [visibility, setVisibility] = useState<VisibilityFilter>("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [menuPosition, setMenuPosition] = useState({ left: 0, top: 0 });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [summary, setSummary] = useState({ total: 0, published: 0, draft: 0, public: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);

  const loadRecords = useCallback(async () => {
    const request = ++listRequest.current;
    setIsLoading(true);
    try {
      const result = await listAudioLessons({ search: query, groupName, status, visibility, page, limit: pageSize });
      if (request !== listRequest.current) return;
      setRecords(result.items);
      setGroupNames(result.groupNames ?? []);
      setTotalItems(result.pagination.totalItems);
      setTotalPages(Math.max(1, result.pagination.totalPages));
      setSummary(result.summary);
    } catch (error) {
      if (request === listRequest.current) {
        toast.error(error instanceof Error ? error.message : "Audio list could not be loaded.");
      }
    } finally {
      if (request === listRequest.current) setIsLoading(false);
    }
  }, [groupName, page, pageSize, query, status, visibility]);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadRecords(), 250);
    return () => window.clearTimeout(timer);
  }, [loadRecords]);

  const saveGroup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isCreatingGroup) return;
    const name = newGroupName.trim();
    if (!name) {
      setGroupError("Enter a group name.");
      return;
    }

    setGroupError("");
    setIsCreatingGroup(true);
    try {
      await createAudioGroup(name);
      await loadRecords();
      groupDialogRef.current?.close();
      toast.success("Group created.");
    } catch (error) {
      setGroupError(error instanceof Error ? error.message : "Group could not be created.");
    } finally {
      setIsCreatingGroup(false);
    }
  };

  const updateRecord = async (record: ManagedAudio, nextStatus: AudioPublicationStatus, nextPublic?: boolean) => {
    setIsMutating(true);
    try {
      await updateAudioLessonStatus(record.slug, nextStatus, nextPublic);
      await loadRecords();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Audio status could not be updated.");
    } finally {
      setIsMutating(false);
      setOpenMenu(null);
    }
  };

  const deleteRecords = async (slugs: string[]) => {
    if (!window.confirm(`Delete ${slugs.length === 1 ? "this audio" : `${slugs.length} audio items`}?`)) return;
    setIsMutating(true);
    try {
      await deleteAudioLessons(slugs);
      setSelected(new Set());
      setOpenMenu(null);
      if (records.length === slugs.length && page > 1) setPage((current) => current - 1);
      else await loadRecords();
      toast.success(slugs.length === 1 ? "Audio deleted." : `${slugs.length} audio items deleted.`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Audio could not be deleted.");
    } finally {
      setIsMutating(false);
    }
  };

  const bulkStatus = async (nextStatus: AudioPublicationStatus) => {
    setIsMutating(true);
    try {
      await bulkUpdateAudioLessonStatus(Array.from(selected), nextStatus);
      setSelected(new Set());
      await loadRecords();
      toast.success(`Selected audio marked as ${nextStatus}.`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Selected audio could not be updated.");
    } finally {
      setIsMutating(false);
    }
  };

  const toggleSelection = (id: string) => {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allVisibleSelected = records.length > 0 && records.every((record) => selected.has(record.slug));
  const percent = (value: number) => summary.total ? `${((value / summary.total) * 100).toFixed(1)}%` : "0%";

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
        <div className="flex flex-wrap gap-3">
          <button
            aria-haspopup="dialog"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0BA226] to-[#098016] px-6 font-extrabold text-white shadow-lg transition hover:-translate-y-0.5"
            onClick={() => {
              setNewGroupName("");
              setGroupError("");
              groupDialogRef.current?.showModal();
            }}
            type="button"
          >
            <Plus size={23} /> Create Group
          </button>
          <Link className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0BA226] to-[#098016] px-6 font-extrabold text-white shadow-lg transition hover:-translate-y-0.5" href="/admin/audio-management/new">
            <Plus size={23} /> Add Audio
          </Link>
        </div>
      </header>

      <dialog
        aria-labelledby="create-audio-group-title"
        className="fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-w-md rounded-2xl border border-[#CDE0CE] bg-white p-6 text-[#123C1D] shadow-lg backdrop:bg-black/40"
        onCancel={(event) => {
          if (isCreatingGroup) event.preventDefault();
        }}
        ref={groupDialogRef}
      >
        <form onSubmit={(event) => void saveGroup(event)}>
          <h2 className="text-xl font-extrabold" id="create-audio-group-title">Create Group</h2>
          <label className="mt-4 block font-bold">
            Group Name
            <input
              aria-describedby={groupError ? "create-audio-group-error" : undefined}
              className="mt-2 h-12 w-full rounded-xl border border-[#BFC9C0] px-4 font-normal outline-none focus:border-[#078A1A]"
              disabled={isCreatingGroup}
              maxLength={100}
              onChange={(event) => {
                setNewGroupName(event.target.value);
                setGroupError("");
              }}
              placeholder="Enter group name"
              required
              value={newGroupName}
            />
          </label>
          {groupError && <p className="mt-2 text-sm text-red-700" id="create-audio-group-error" role="alert">{groupError}</p>}
          <div className="mt-5 flex flex-wrap justify-end gap-3">
            <button className="rounded-xl border border-[#BDD7BF] px-4 py-2 font-bold" disabled={isCreatingGroup} onClick={() => groupDialogRef.current?.close()} type="button">
              Cancel
            </button>
            <button className="rounded-xl bg-[#087C22] px-4 py-2 font-bold text-white disabled:opacity-60" disabled={isCreatingGroup} type="submit">
              {isCreatingGroup ? "Creating…" : "Create Group"}
            </button>
          </div>
        </form>
      </dialog>

      <section className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={<Headphones />} label="Total Audio" value={summary.total} />
        <StatCard icon={<CheckCircle2 />} label="Published" percentage={percent(summary.published)} value={summary.published} />
        <StatCard icon={<FileText />} label="Draft" percentage={percent(summary.draft)} value={summary.draft} />
        <StatCard icon={<Radio />} label="Public Audio" percentage={percent(summary.public)} value={summary.public} />
      </section>

      <section className="mt-6 overflow-hidden rounded-2xl border border-[#DDEBDD] bg-white shadow-[0_12px_40px_rgba(18,72,25,0.05)]">
        <div className="grid gap-3 p-4 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,0.9fr))]">
          <label className="flex h-12 items-center gap-3 rounded-xl border border-[#CDD7CF] px-4 focus-within:border-[#07931B]">
            <Search size={20} />
            <input className="min-w-0 flex-1 border-0 bg-transparent outline-none" onChange={(event) => { setQuery(event.target.value); setPage(1); setSelected(new Set()); }} placeholder="Search audio by title or keyword..." value={query} />
          </label>
          <div className="relative min-w-0">
            <Folder aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#07931B]" size={20} />
            <select
              aria-label="Filter by group"
              className="h-12 w-full truncate rounded-xl border border-[#CDD7CF] bg-white pr-3 pl-11 font-semibold outline-none focus:border-[#07931B]"
              onChange={(event) => {
                setGroupName(event.target.value);
                setPage(1);
                setSelected(new Set());
              }}
              value={groupName}
            >
              <option value="">All Groups</option>
              {groupName && !groupNames.includes(groupName) && (
                <option value={groupName}>{groupName}</option>
              )}
              {groupNames.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>
          <select className="h-12 rounded-xl border border-[#CDD7CF] bg-white px-4 font-semibold outline-none focus:border-[#07931B]" onChange={(event) => { setStatus(event.target.value as StatusFilter); setPage(1); setSelected(new Set()); }} value={status}>
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
          <select className="h-12 rounded-xl border border-[#CDD7CF] bg-white px-4 font-semibold outline-none focus:border-[#07931B]" onChange={(event) => { setVisibility(event.target.value as VisibilityFilter); setPage(1); setSelected(new Set()); }} value={visibility}>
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
                    records.forEach((record) => allVisibleSelected ? next.delete(record.slug) : next.add(record.slug));
                    return next;
                  });
                }} type="checkbox" /></th>
                <th className="p-3">#</th><th className="p-3">Audio Title</th><th className="p-3">Duration</th><th className="p-3">Status</th><th className="p-3">Public Audio</th><th className="p-3">Last Updated</th><th className="rounded-r-xl p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record, index) => (
                <tr className="border-b border-[#E7EDE8] last:border-0" key={record.id}>
                  <td className="p-3"><input aria-label={`Select ${record.title}`} checked={selected.has(record.slug)} onChange={() => toggleSelection(record.slug)} type="checkbox" /></td>
                  <td className="p-3 font-bold">{(page - 1) * pageSize + index + 1}</td>
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#E7F8E5] text-[#07931B]"><Headphones size={20} /></div>
                      <div className="min-w-0">
                        <p className="font-extrabold text-[#152018]">{record.title}</p>
                        {record.groupName && (
                          <span className="mt-1 inline-flex max-w-full items-center gap-1.5 rounded-full bg-[#E8F4E8] px-2.5 py-1 text-xs font-medium text-[#123C1D]">
                            <Folder aria-hidden="true" className="shrink-0" size={14} />
                            <span className="wrap-anywhere">{record.groupName}</span>
                          </span>
                        )}
                        <p className="text-[#4E5751]">{record.bengaliTitle}</p>
                      </div>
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
                      onClick={() => void updateRecord(record, record.status, !record.isPublic)}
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
                            void updateRecord(record, "published");
                          }}
                          type="button"
                        >
                          <Play size={17} /> Publish
                        </button>
                        <button
                          aria-pressed={record.status === "draft"}
                          className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-semibold transition ${record.status === "draft" ? "bg-[#FFF3D9] text-[#9A5A00]" : "hover:bg-[#EFF8EF]"}`}
                          onClick={() => {
                            void updateRecord(record, "draft", false);
                          }}
                          type="button"
                        >
                          <FileAudio size={17} /> Save as Draft
                        </button>
                        <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-semibold text-red-600 hover:bg-red-50" onClick={() => void deleteRecords([record.slug])} type="button"><Trash2 size={17} /> Delete</button>
                      </div>,
                      document.body,
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!isLoading && records.length === 0 && <div className="py-16 text-center text-[#68716D]">No audio matches these filters.</div>}
          {isLoading && <div className="py-16 text-center text-[#68716D]">Loading audio...</div>}
        </div>

        <div className="m-4 flex flex-col gap-4 rounded-xl bg-[#F1FAF0] p-3 lg:flex-row lg:items-center">
          <p className="font-extrabold">{selected.size} selected</p>
          <div className="flex flex-wrap gap-2 lg:ml-auto">
            <button className="inline-flex items-center gap-2 rounded-xl border border-[#9EDBA4] px-4 py-2 font-bold text-[#087C22] disabled:opacity-40" disabled={!selected.size || isMutating} onClick={() => void bulkStatus("published")} type="button"><Play size={17} /> Publish</button>
            <button className="inline-flex items-center gap-2 rounded-xl border border-[#BFCBC1] px-4 py-2 font-bold disabled:opacity-40" disabled={!selected.size || isMutating} onClick={() => void bulkStatus("draft")} type="button"><Pencil size={17} /> Draft</button>
            <button className="inline-flex items-center gap-2 rounded-xl border border-red-300 px-4 py-2 font-bold text-red-600 disabled:opacity-40" disabled={!selected.size || isMutating} onClick={() => void deleteRecords(Array.from(selected))} type="button"><Trash2 size={17} /> Delete</button>
          </div>
        </div>

        <footer className="flex flex-col gap-4 border-t border-[#E4EBE5] p-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex items-center gap-2 text-sm">Rows per page:
            <select className="rounded-lg border border-[#CFD8D0] px-3 py-2" onChange={(event) => { setPageSize(Number(event.target.value)); setPage(1); }} value={pageSize}><option value={5}>5</option><option value={10}>10</option></select>
          </label>
          <p className="text-sm font-semibold">{totalItems ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, totalItems)} of {totalItems}</p>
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
