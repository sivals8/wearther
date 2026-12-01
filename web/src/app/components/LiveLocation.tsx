"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

interface LiveLocationProps {
    hasSelectedLocation: boolean;
}

export default function LiveLocation ({
    hasSelectedLocation,
}: LiveLocationProps) {
    const router = useRouter();

    useEffect(() => {
        //don't override a manually selected location

        if (hasSelectedLocation) {
            return;
        }

        //check if browser supports geolocation
        if (!navigator.geolocation) {
            return;
        }

        //retrieve current location
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                const params = new URLSearchParams({
                    lat: latitude.toFixed(5),
                    lon: longitude.toFixed(5),
                    city: "Current Location",
                });

                router.replace(`/?${params.toString()}`);
        
            },
            (error) => {
                console.log("Unable to retrieve location", error.message);
            },
            {
                enableHighAccuracy: false,
                timeout: 10000,
                maximumAge: 300000,
            }
        );
    }, [hasSelectedLocation, router]);

    return null;
}