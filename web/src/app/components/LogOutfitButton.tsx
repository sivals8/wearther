"use client";

import { useState, useRef, useEffect } from "react";
import { PlusCircle, X, Camera, ImagePlus } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { 
    topOptions,
    outerWearOptions,
    bottomsOptions,
    footwearOptions,
    accessoryOptions,
} from "../lib/clothingOptions";
import MultiSelectDropdown from "./MultiSelectDropdown";
import Dropdown from "./Dropdown";
export default function LogOutfitButton() {
    //track if the log fit modal is opened
    const [isOpen, setIsOpen] = useState(false);

    function handleOpenModal() {
        setIsOpen(true);
    }

    function handleCloseModal() {
        setIsOpen(false);
        setOutfitPhoto(null);
        setSubmitAttempted(false);

        if(fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }

    //handle the selected outfiit pic
    function handlePhotoChange(event: React.ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];


        if(!file) {
            return;
        }
        
        //only accept img
        const isImage = file.type.startsWith("image/");
        const isHeic = /\.(heic|heif)$/i.test(file.name);
        if(!isImage && !isHeic) {
            alert("Please select a valid image file.");
            return;
        }

        //limit photo size to 5 MB
        if (file.size > 5 * 1024 * 1024) {
            alert ("Please select an image smaller than 5MB.");
            return;
        }

        setOutfitPhoto(file);
    }

    //removing the selected pic
    function handleRemovePhoto() {
        setOutfitPhoto(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }


    //store the selected outfit photo
    const[outfitPhoto, setOutfitPhoto] = useState<File | null>(null);

    //temp url used to preview theh photo
    const [photoPreview, setPhotoPreview] = useState<string | null>(null);

    //reference to teh hidden file input
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if(!outfitPhoto) {
            setPhotoPreview(null);
            return;
        }
        const previewUrl = URL.createObjectURL(outfitPhoto);

        setPhotoPreview(previewUrl);

        //release old url when pic changes
        return () => {
            URL.revokeObjectURL(previewUrl);
        }
    }, [outfitPhoto]);

    //store the clothing the user is wearing
    const [top, setTop] = useState<string[]>([]);
    const [outerwear, setOuterwear] = useState("");
    const [bottoms, setBottoms] = useState<string[]>([]);
    const [footwear, setFootwear] = useState("");
    const [accessories, setAccessories] = useState<string[]>([]);
    const [comfortRating, setComfortRating] = useState("");
    const comfortOptions = [
        "Too cold",
        "Slightly cold",
        "Comfortable",
        "Slightly warm",
        "Too warm",

    ];
    const [notes, setNotes] = useState("");
    const [submitAttempted, setSubmitAttempted] = useState(false);

    const topError = submitAttempted && top.length === 0;
    const bottomError = submitAttempted && bottoms.length === 0;
    const outerwearError = submitAttempted && outerwear === "";
    const footwearError = submitAttempted && footwear === "";
    const comfortError = submitAttempted && comfortRating === "";

    const hasError = topError || bottomError || outerwearError || footwearError || comfortError;
  
    //multi select accessories
    // Add or remove an accessory from the selected list
    function handleAccessoryClick(accessory: string) {
        if (accessories.includes(accessory)) {
            setAccessories(accessories.filter((item) => item !== accessory));
        } else {
            setAccessories([...accessories, accessory]);
        }
    }

    //collect and submit the users outfit
    function handleSubmitOutfit() {
        //make sure required fields are filled
        setSubmitAttempted(true);
        
        if(top.length == 0 || bottoms.length == 0 || outerwear === "" || footwear === "" || comfortRating  === "") {
            //alert("Please complete all required fields.");
            return;
        }

        //collect the outfit info
        const outfitLog = {
            top: top,
            bottoms: bottoms,
            outerwear: outerwear,
            footwear: footwear,
            accessories: accessories,
            comfortRating: comfortRating,
            notes: notes,
            photo: outfitPhoto,
            loggedAt: new Date().toISOString(),
        };
        //test the collected info before connecting to backend
        console.log("outift log:", outfitLog);
    }

    return (
        <>
            {/*button to open oufit logging */}
            <button
                type = "button"
                onClick = {handleOpenModal}
                className = "liquid-glass button grid grid-rows-2 place-items-center gap-2 rounded-3xl p-3 text-white active:scale-95 active:brightness-120 transition-all duration-200"
            >
                <PlusCircle className = "h-5 w-5 text-white" />
                <span className = "text-sm text-white">
                    Log Outfit
                </span>
            </button>

            {/*outfit logging modal */}
            {isOpen && (
                <div className = "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
                    <div 
                        role = "dialog"
                        aria-modal = "true"
                        aria-labelledby = "log-outfit-title"
                        className = "w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-gray-800 p-4 text-white shadow-xl"
                    >
                        <div className = "flex items-center justify-between">
                            <h2
                                id = "log-outfit-title"
                                className = "text-xl font-bold"
                            >
                                Log Today's Outfit
                            </h2>

                            <button
                            type = "button"
                            onClick={handleCloseModal}
                            aria-label = "Close outfit modal"
                            className = "rounded-full p-2 hover:bg-white/10"
                            >
                                <X className = "h-4 w-4" />

                            </button>
                        </div>

                        <p className = "mt-2 text-sm text-white/70">
                            Record your outfit and how comfortable you felt.
                        </p>
                        
                        {/*optional photo of outfit */}
                        <div className = "mt-6">
                            <p className = "mb-2 text-sm font-medium text-white">
                                Outfit Photo <span className = "text-white/50">(Optional)</span>
                            </p>

                            {/*hidden file input */}
                            <input
                                ref = {fileInputRef}
                                type = "file"
                                //accept = "image/*,.heic,.heif"
                                onChange = {handlePhotoChange}
                                className = "hidden"
                            />

                            {photoPreview ? (
                                <div className = "relative overflow-hidden rounded-2xl bg-white/10">
                                    <img
                                        src = {photoPreview}
                                        alt = "Selected Outfit Preview"
                                        className = "h-56 w-full object-contain"
                                    />

                                    {/* option to remove photo */}
                                    <button
                                        type = "button"
                                        onClick = {handleRemovePhoto}
                                        aria-label = "Remove selected photo"
                                        className = "absolute right-2 top-2 rounded-full bg-black/70 p-2 text-white"
                                    >
                                        <X className = "h-3 w-3" />
                                    </button>
                                </div>
                            ) : (
                                <button
                                    type = "button"
                                    onClick = {() => fileInputRef.current?.click()}
                                    className = "flex w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/30 bg-white/5 p-6 text-white/70 hover:bg-white/10"
                                >
                                    <ImagePlus className = "h-7 w-7" />
                                    <span className = "text-sm">Add Photo of Outfit</span>
                                    <span className = "text-xs text-white/40">
                                        Choose a photo or take one with your camera.
                                    </span>
                                </button>
                            )}

                            {photoPreview && (
                                <button
                                    type="button"
                                    onClick= {() => fileInputRef.current?.click()}
                                    className = "mt-3 tet-sm text-pink-200 hover:underline"
                                >
                                Change Photo
                                </button>

                            )}

                            <p className = "mt-2 text-xs text-white/40">
                                JPG, PNG, or other supported image formats. Maximum 5 MB.
                            </p>
                        </div>

                         {/*Clothing selection (only one select per section for now)*/}
                        <div className = "mt-6">
                            <h3 className = "text-md font-bold text-white">
                                What did you wear?
                            </h3>
                            <h3 className = "text-xs text-white/50">
                                Fields marked with * are required.
                            </h3>

                            {/* top selection */}
                            <MultiSelectDropdown 
                                label = "Top *"
                                placeholder="Select tops"
                                options = {topOptions}
                                selected = {top}
                                onChange={setTop}
                                required = {true}
                                error = {topError}
                            />
                        

                            {/* bottoms selection */}
                           
                            <MultiSelectDropdown 
                                label = "Bottoms *"
                                placeholder="Select bottoms"
                                options = {bottomsOptions}
                                selected = {bottoms}
                                onChange={setBottoms}
                                required = {true}
                                error = {bottomError}
                            />


                            {/* outerwear selection */}
                            <Dropdown 
                                label = "Outerwear *"
                                placeholder="Select outer layer"
                                options = {outerWearOptions}
                                selected = {outerwear}
                                onChange={setOuterwear}
                                required = {true}
                                error = {outerwearError}
                            />

                            {/* footwear selection */}
                            <Dropdown 
                                label = "Footwear *"
                                placeholder="Select footwear"
                                options = {footwearOptions}
                                selected = {footwear}
                                onChange={setFootwear}
                                required = {true}
                                error = {footwearError}
                            />

                            {/* accessories selection */}
                            <div className="mt-3 flex flex-col gap-2">
                                <label className="text-sm text-white/80">
                                    Accessories
                                </label>

                                <div className="flex flex-wrap gap-2 justify-center">
                                    {accessoryOptions.map((option) => (
                                        <button
                                            key={option}
                                            type="button"
                                            onClick={() => handleAccessoryClick(option)}
                                            aria-pressed={accessories.includes(option)}
                                            className={`rounded-xl px-3 py-2 text-sm transition-colors ${
                                                accessories.includes(option)
                                                    ? "bg-pink-200 text-slate-900"
                                                    : "bg-white/10 text-white"
                                            }`}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/*Comfort Rating */}
                            <div className = "mt-6">
                                <h3 className = {`text-sm ${
                                    comfortError ? "text-red-400" : "text-white/80"
                                }`}>
                                    Please select a comfort rating. *
                                </h3>
                                
                                <div className = "mt-3 flex flex-wrap justify-center gap-2">
                                    {comfortOptions.map((option) => (
                                        <button 
                                            key = {option}
                                            type = "button"
                                            onClick={() => setComfortRating(option)}
                                            aria-pressed = {comfortRating === option}
                                            className = {`rounded-xl px-3 py-2 text-sm transition-colors ${
                                                comfortRating === option
                                                    ? "bg-pink-200 text-slate-900"
                                                    : "bg-white/10 text-white"
                                            }`}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/*Additional Notes */}
                            <div className = "mt-6">
                                <label className = "text-sm text-white/80">
                                    Additional Notes (Optional)
                                </label>

                                <textarea 
                                value = {notes}
                                onChange={(event) => setNotes(event.target.value)}
                                placeholder="Anything else about your outfit?"
                                rows = {3}
                                className = "mt-2 w-full resize-none rounded-xl bg-white/10 p-3 text-base text-white outline-none" 
                                />
                            </div>

                            {/*if theres error tell them to fix */}
                            {hasError && (
                                <p className = "mt-3 text-sm text-red-400">
                                    Please complete all required fields.
                                </p>

                            )}
                            {/*submit outfit button */}
                            <button 
                                type = "button"
                                onClick={handleSubmitOutfit}
                                className = "mt-6 w-full rounded-xl bg-pink-200 p-3 text-sm font-bold text-slate-900 transition-all duration-200 active:scale-95">
                                    Save Outfit
                            </button>

                        
                        </div>
                        

                    </div>

                </div>
            )}

           
        </>
    )
}