"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { CheckIcon, ChevronDownIcon } from "@/components/Icons";
import styles from "./CustomSelect.module.css";

export interface CustomSelectOption {
  value: string;
  label: string;
  description?: string;
}

export interface CustomSelectGroup {
  label: string;
  options: CustomSelectOption[];
}

interface CustomSelectProps {
  id?: string;
  label: string;
  value: string;
  options?: CustomSelectOption[];
  groups?: CustomSelectGroup[];
  onChange: (value: string) => void;
  placeholder?: string;
  compact?: boolean;
  leadingIcon?: React.ReactNode;
}

export function CustomSelect({
  id,
  label,
  value,
  options,
  groups,
  onChange,
  placeholder = "Choose an option",
  compact = false,
  leadingIcon,
}: CustomSelectProps) {
  const autoId = useId();
  const baseId = id || autoId;
  const labelId = `${baseId}-label`;
  const triggerId = `${baseId}-trigger`;
  const listboxId = `${baseId}-listbox`;

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const typeBufferRef = useRef("");
  const typeTimeoutRef = useRef<number | null>(null);

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const normalizedGroups: CustomSelectGroup[] = useMemo(() => {
    if (groups && groups.length > 0) return groups;
    if (options && options.length > 0) return [{ label: "", options }];
    return [];
  }, [groups, options]);

  const flatOptions = useMemo(() => {
    const list: CustomSelectOption[] = [];
    for (const grp of normalizedGroups) {
      for (const opt of grp.options) {
        list.push(opt);
      }
    }
    return list;
  }, [normalizedGroups]);

  const selectedOption = useMemo(
    () => flatOptions.find((opt) => opt.value === value) || null,
    [flatOptions, value]
  );

  function openMenu() {
    const idx = flatOptions.findIndex((o) => o.value === value);
    setActiveIndex(idx >= 0 ? idx : 0);
    setOpen(true);
  }

  function closeMenu(returnFocus = false) {
    setOpen(false);
    if (returnFocus) {
      triggerRef.current?.focus();
    }
  }

  function selectByIndex(idx: number) {
    const opt = flatOptions[idx];
    if (!opt) return;
    onChange(opt.value);
    closeMenu(true);
  }

  // Close when clicking outside or pressing Escape globally
  useEffect(() => {
    if (!open) return;

    function handlePointerDown(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu(true);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  // Keep active option visible inside scrollable popover
  useEffect(() => {
    if (!open) return;
    const activeEl = optionRefs.current[activeIndex];
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  function handleTriggerKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
    if (flatOptions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        openMenu();
      } else {
        setActiveIndex((prev) => (prev + 1 < flatOptions.length ? prev + 1 : 0));
      }
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        openMenu();
      } else {
        setActiveIndex((prev) => (prev - 1 >= 0 ? prev - 1 : flatOptions.length - 1));
      }
      return;
    }

    if (e.key === "Home") {
      if (open) {
        e.preventDefault();
        setActiveIndex(0);
      }
      return;
    }

    if (e.key === "End") {
      if (open) {
        e.preventDefault();
        setActiveIndex(flatOptions.length - 1);
      }
      return;
    }

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open) {
        selectByIndex(activeIndex);
      } else {
        openMenu();
      }
      return;
    }

    if (e.key === "Tab" && open) {
      setOpen(false);
      return;
    }

    // Type-ahead jump
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (typeTimeoutRef.current) window.clearTimeout(typeTimeoutRef.current);
      typeBufferRef.current += e.key.toLowerCase();
      const query = typeBufferRef.current;
      typeTimeoutRef.current = window.setTimeout(() => {
        typeBufferRef.current = "";
      }, 500);

      const matchIdx = flatOptions.findIndex((o) =>
        o.label.toLowerCase().startsWith(query)
      );
      if (matchIdx >= 0) {
        if (open) {
          setActiveIndex(matchIdx);
        } else {
          onChange(flatOptions[matchIdx].value);
        }
      }
    }
  }

  let runningIdx = 0;

  return (
    <div
      ref={containerRef}
      className={`${styles.wrap} ${open ? styles.wrapOpen : ""} ${compact ? styles.compact : ""}`}
    >
      <span id={labelId} className={styles.label}>
        {label}
      </span>

      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        role="combobox"
        aria-labelledby={`${labelId} ${triggerId}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => (open ? closeMenu(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className={`${styles.trigger} ${open ? styles.triggerOpen : ""}`}
      >
        <span className={styles.triggerMain}>
          {leadingIcon && <span className={styles.leadingIcon}>{leadingIcon}</span>}
          <span className={styles.triggerTextGroup}>
            <span className={styles.triggerValue}>
              {selectedOption ? selectedOption.label : placeholder}
            </span>
            {!compact && selectedOption?.description && (
              <span className={styles.triggerBadge}>{selectedOption.description}</span>
            )}
          </span>
        </span>
        <span className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`} aria-hidden="true">
          <ChevronDownIcon size={compact ? 15 : 17} />
        </span>
      </button>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          className={styles.popover}
        >
          {normalizedGroups.map((group) => (
            <div key={group.label || "default"} className={styles.group}>
              {group.label && (
                <div className={styles.groupLabel} role="presentation">
                  {group.label}
                </div>
              )}
              {group.options.map((opt) => {
                const idx = runningIdx++;
                const isSelected = opt.value === value;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={opt.value}
                    ref={(el) => {
                      optionRefs.current[idx] = el;
                    }}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    tabIndex={-1}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => selectByIndex(idx)}
                    className={`${styles.option} ${isSelected ? styles.optionSelected : ""} ${
                      isActive ? styles.optionActive : ""
                    }`}
                  >
                    <span className={styles.optionTextGroup}>
                      <span className={styles.optionLabel}>{opt.label}</span>
                      {opt.description && (
                        <span className={styles.optionDesc}>{opt.description}</span>
                      )}
                    </span>
                    {isSelected && (
                      <span className={styles.checkBadge} aria-hidden="true">
                        <CheckIcon size={14} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
