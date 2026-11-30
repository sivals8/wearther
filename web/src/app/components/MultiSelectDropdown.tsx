"use client";

import { useState } from "react";
import { ChevronDown, X } from "lucide-react";

interface MultiSelectDropdownProps {
    label: string;
    placeholder: string;
    options: string[];
    selected: string[];
    onChange: (selected: string[]) => void;
    required?: boolean;
    error?: boolean;
}

export default function MultiSelectDropdown({
    label,
    placeholder,
    options, 
    selected,
    onChange,
    required = false,
    error = false,
}: MultiSelectDropdownProps) {
    //track if dropdown is expanded
    const [isExpanded, setIsExpanded] = useState(false);

    //add or remove selected clothing item
    function handleOptionClick(option: string) {
        if (selected.includes(option)) {
            onChange(selected.filter((item) => item != option));
        }
        else {
            onChange([...selected, option]);
        }
    }

    return (
        <div className = "mt-3 flex flex-col gap-2">
            <span className = {`text-sm ${
                error ? "text-red-400" : "text-white/80"
            }`}>
                {label}
            </span>

            {/*dropdown */}
            <button
                type = "button"
                onClick={() => setIsExpanded(!isExpanded)}
                aria-expanded={isExpanded}
                className = "flex w-full items-center justify-between rounded-xl bg-white/10 p-3 text-sm text-white"
            >
                <span>
                    {selected.length > 0
                        ? `${selected.length} selected`
                        : placeholder 
                    }
                </span>

                <ChevronDown
                    className={`h-4 w-4 transition-transform duration-250 ${
                        isExpanded ? "rotate-180" : "" 
                    }`}
                />

            </button>

            {/* clothing options */}
            {isExpanded && (
                <div className = "flex flex-col gap-3 rounded-xl bg-white/5 p-3">
                    {options.map((option) => (
                        <label 
                            key = {option}
                            className = "flex items-center gap-3 text-sm text-white"
                        >
                            <input
                                type = "checkbox"
                                checked = {selected.includes(option)}
                                onChange = {() => handleOptionClick(option)}
                                className = "h-4 w-4 accent-pink-200"
                            />
                            {option}
                        </label>
                    ))}
                </div>

            )}

            {/* selected clothes */}
            {selected.length > 0 && (
                <div className = "flex flex-wrap gap-2">
                    {selected.map((item) => (
                        <button 
                            key = {item}
                            type = "button"
                            onClick = {() => handleOptionClick(item)}
                            aria-label = {`Remove ${item}`}
                            className = "flex items-center gap-2 rounded-lg bg-pink-200 px-3 py-2 text-xs text-slate-900"
                        >
                            {item}
                            <X className = "h-3 w-3" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}