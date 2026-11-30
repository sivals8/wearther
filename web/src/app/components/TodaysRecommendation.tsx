"use client";

import { useState } from "react";
import { Shirt, ChevronDown } from "lucide-react";
import type { OutfitRecommendation } from "../lib/outfitRecommendation";
import { SunglassesIcon, PantsIcon } from "@phosphor-icons/react";
interface TodaysRecommendationProps {
    outfit: OutfitRecommendation;
}

export default function TodaysRecommendation({ outfit}: TodaysRecommendationProps) {
    //track if the section is expanded
    const [isExpanded, setIsExpanded] = useState(false);

    //change state when clicked
    function handleOutfitClick() {
        setIsExpanded(!isExpanded);
    }

    return (
        <div className = "mt-auto w-full pt-12">
            <div className = "liquid-glass relative mx-auto rounded-2xl p-5">

                <div className = "flex items-center gap-2 text-white">
                    <Shirt className = "h-5 w-5" />
                    <span className = "text-md font-bold">
                        What Should I Wear?
                    </span>
                </div>

                <div className = "mt-2 text-lg font-bold text-pink-200">
                    {outfit.top}
                    {outfit.outerwear !== "None" && (
                        <> + {outfit.outerwear}</>
                    )}
                </div>

                {/*toggle info */}
                <button
                    type = "button"
                    onClick = {handleOutfitClick}
                    aria-expanded = {isExpanded}
                    className = "mt-3 flex w-full items-center text-sm font-light text-white gap-2"
                >
                    <span>More Details</span>
                    <ChevronDown 
                        className = {`h-4 w-4 transition-transform duration-250 ${
                            isExpanded ? "rotate-180" : ""
                        }`}
                    />
                </button>

                {/*dropdown of full fit */}
                <div
                    className = {`grid transition-[grid-template-rows] duration-250 ease-[cubic-bezier(0.45,0.25,0.40,0.65)]  ${
                        isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                >
                    <div className = "min-h-0 overflow-hidden mt-2">
                        <div 
                            className={`text-sm text-white transition-all duration-250 rounded-2xl bg-white/10 p-3  ${
                            isExpanded ? "pt-3 opacity-100" : "pt-0 opacity-0"
                        }`}>
                            <div className = "flex flex-row gap-2 items-center">
                                <PantsIcon className = "h-4 w-4" />
                                <p>{outfit.bottoms}</p>
                            </div>
                            
                            <div className = "flex flex-row gap-2 items-center">
                                
                                {outfit.accessories.length > 0 && (
                                    <>
                                    <SunglassesIcon className = "h-4 w-4" />
                                    <p>{outfit.accessories.join(", ")}</p>
                                    </>
                                )}
                            </div>

                            <p className = "mt-2 text-white/80">
                                {outfit.explanation}
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}