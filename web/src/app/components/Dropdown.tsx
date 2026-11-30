"use client";

import { useState } from "react";
import { ChevronDown, X } from "lucide-react";

interface MultiSelectDropdownProps {
    label: string;
    placeholder: string;
    options: string[];
    selected: string;
    onChange: (selected: string) => void;
    required?: boolean;
    error?: boolean;
}

export default function Dropdown({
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

    return (
        <div className = "mt-3 flex flex-col">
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
                    {selected !== "" ? selected : placeholder}
                </span>

                <ChevronDown
                    className={`h-4 w-4 transition-transform duration-250 ${
                        isExpanded ? "rotate-180" : "" 
                    }`}
                />

            </button>

            {/* clothing options */}
            <div
                className={`grid transition-[grid-template-rows] duration-250 ease-[cubic-bezier(0.45,0.25,0.40,0.65)] ${
                    isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
                inert={!isExpanded}
            >
                <div className="min-h-0 overflow-hidden">
                    <div className={`flex flex-col gap-1 rounded-xl bg-white/5 p-2 transition-opacity duration-250 ${
                        isExpanded ? "opacity-100" : "opacity-0"
                    }`}>
                        {options.map((option) => (
                            <button
                                key={option}
                                type="button"
                                onClick={() => {
                                    onChange(option);
                                    setIsExpanded(false);
                                }}
                                className={` rounded-lg line p-2 text-left text-sm ${
                                    selected === option
                                        ? "bg-pink-200 text-slate-900"
                                        : "text-white hover:bg-white/10"
                                }`}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}