"use client";

import { ChevronDown, Folder, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const hiddenGroupsKey = "audio-management.hidden-filter-groups";

interface AudioGroupFilterProps {
  groupNames: string[];
  value: string;
  onChange: (name: string) => void;
}

export function AudioGroupFilter({ groupNames, value, onChange }: AudioGroupFilterProps) {
  const dropdown = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const confirmation = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState<string[]>([]);
  const [pendingGroup, setPendingGroup] = useState("");

  useEffect(() => {
    if (!open) return;
    const dismissOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !dropdown.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, [open]);

  const toggle = () => {
    if (!open) {
      try {
        const stored = window.localStorage.getItem(hiddenGroupsKey);
        if (stored !== null) {
          const names: unknown = JSON.parse(stored);
          if (Array.isArray(names)) setHidden(names.filter((name): name is string => typeof name === "string"));
        }
      } catch {
        // Keep the in-memory preference when browser storage is unavailable.
      }
    }
    setOpen(!open);
  };

  const saveHidden = (names: string[]) => {
    setHidden(names);
    try {
      window.localStorage.setItem(hiddenGroupsKey, JSON.stringify(names));
    } catch {
      // The dropdown still reflects the removal while this page is open.
    }
  };

  const chooseGroup = (name: string) => {
    onChange(name);
    setOpen(false);
    trigger.current?.focus();
  };

  const deleteFromDropdown = () => {
    if (!pendingGroup) return;
    saveHidden([...hidden, pendingGroup]);
    if (value === pendingGroup) onChange("");
    confirmation.current?.close();
    setOpen(false);
    trigger.current?.focus();
  };

  const availableGroups = value && !groupNames.includes(value) ? [value, ...groupNames] : groupNames;
  const visibleGroups = availableGroups.filter((name) => !hidden.includes(name));

  return (
    <>
      <div
        className="relative min-w-0"
        onBlur={(event) => {
          if (
            !event.currentTarget.contains(event.relatedTarget) &&
            !confirmation.current?.contains(event.relatedTarget)
          ) {
            setOpen(false);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            event.stopPropagation();
            setOpen(false);
            trigger.current?.focus();
          }
        }}
        ref={dropdown}
      >
        <button
          aria-controls="audio-group-filter-options"
          aria-expanded={open}
          aria-label={`Filter by group: ${value || "All Groups"}`}
          className="flex h-12 w-full items-center gap-2 rounded-xl border border-[#CDD7CF] bg-white px-4 text-left font-semibold focus:border-[#07931B]"
          onClick={toggle}
          ref={trigger}
          type="button"
        >
          <Folder aria-hidden="true" className="shrink-0 text-[#07931B]" size={20} />
          <span className="min-w-0 flex-1 truncate">{value || "All Groups"}</span>
          <ChevronDown aria-hidden="true" className="shrink-0" size={16} />
        </button>
        <div
          className="absolute inset-x-0 top-full z-30 mt-1 max-h-72 overflow-y-auto rounded-xl border border-[#CDD7CF] bg-white p-1 text-sm shadow-lg"
          hidden={!open}
          id="audio-group-filter-options"
        >
          <button aria-pressed={!value} className="w-full rounded-lg px-3 py-2 text-left hover:bg-[#F0F8EF] aria-pressed:bg-[#E7F8E5]" onClick={() => chooseGroup("")} type="button">
            All Groups
          </button>
          <ul>
            {visibleGroups.map((name) => (
              <li className="flex items-center rounded-lg hover:bg-[#F0F8EF]" key={name}>
                <button aria-pressed={value === name} className="min-w-0 flex-1 truncate rounded-lg px-3 py-2 text-left aria-pressed:bg-[#E7F8E5]" onClick={() => chooseGroup(name)} type="button">
                  {name}
                </button>
                <button
                  aria-label={`Delete ${name} from the dropdown`}
                  className="grid size-9 shrink-0 place-items-center rounded-lg text-[#4E5751] hover:bg-[#E7F8E5]"
                  onClick={() => {
                    setPendingGroup(name);
                    confirmation.current?.showModal();
                  }}
                  title="Delete from dropdown"
                  type="button"
                >
                  <Trash2 aria-hidden="true" size={16} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <dialog
        aria-describedby="delete-audio-group-description"
        aria-labelledby="delete-audio-group-title"
        className="fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-w-md rounded-2xl border border-[#CDE0CE] bg-white p-6 text-[#123C1D] shadow-lg backdrop:bg-black/40"
        onClose={() => trigger.current?.focus()}
        ref={confirmation}
      >
        <h2 className="text-xl font-extrabold wrap-anywhere" id="delete-audio-group-title">Delete “{pendingGroup}” from the dropdown?</h2>
        <p className="mt-2 text-sm text-[#4E5751]" id="delete-audio-group-description">
          This applies in this browser. Existing audio will keep its group.
        </p>
        <div className="mt-5 flex flex-wrap justify-end gap-3">
          <button className="rounded-xl border border-[#BDD7BF] px-4 py-2 font-bold" onClick={() => confirmation.current?.close()} type="button">
            Cancel
          </button>
          <button className="rounded-xl bg-red-700 px-4 py-2 font-bold text-white" onClick={deleteFromDropdown} type="button">
            Delete
          </button>
        </div>
      </dialog>
    </>
  );
}
