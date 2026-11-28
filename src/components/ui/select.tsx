"use client";

import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";

type SelectFieldProps = {
  id: string;
  name?: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly (readonly [string, string])[];
  className?: string;
};

export function SelectField({ id, name, label, value, onChange, options, className }: SelectFieldProps) {
  return (
    <Select.Root name={name} value={value || "all"} onValueChange={(next) => onChange(next === "all" ? "" : next)}>
      <Select.Trigger id={id} aria-label={label} className={["select-trigger", className].filter(Boolean).join(" ")}>
        <Select.Value />
        <Select.Icon asChild><ChevronDown size={16} aria-hidden /></Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content position="popper" sideOffset={6} className="select-popup" data-lenis-prevent>
          <Select.Viewport>
            {options.map(([key, text]) => (
              <Select.Item key={key} value={key} className="select-option">
                <Select.ItemText>{text}</Select.ItemText>
                <Select.ItemIndicator><Check size={15} /></Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
