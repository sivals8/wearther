//info to return
export interface OutfitRecommendation {
    top: string;
    outerwear: string;
    bottoms: string;
    footwear: string;
    accessories: string[];
    explanation: string;

}

//info to used to recommend outfit
export interface WeatherFactors {
    temperature: number;
    feelsLike: number;
    precipitationProbability: number;
    windSpeed: number;
}

//generate recommendation based on temp

export function getOutfitRecommendation(
    weather: WeatherFactors
): OutfitRecommendation {

    //use feelsLike temp as a base for selecting layers
    const temperature = weather.feelsLike;
    //really cold
    if (temperature <= 0) {
        return {
            top: "Warm sweater",
            outerwear: "Winter jacket",
            bottoms: "Thick or insulated pants",
            footwear: "Winter boots",
            accessories: ["Gloves", "Scarf", "Beanie", "Earmuffs"],
            explanation: "Freezing temperatures calls for bundled layers.",
        };
    }

    //cold
    if (temperature <= 10) {
        return {
            top: "Sweater",
            outerwear: "Warm jacket",
            bottoms: "Jeans or sweatpants",
            footwear: "Closed toe shoes",
            accessories: ["Light gloves"],
            explanation: "Cold weather calls for a warm outer layer.",
        };
    }

    //mild
    if (temperature <= 18) {
        return {
            top: "Long / short sleeve",
            outerwear: "Light jacket",
            bottoms: "Jeans or light joggers",
            footwear: "Closed toe shoes",
            accessories: [],
            explanation: "Mild temperatures are comfortable with light layers.",
        };
    }

    //warm
    if (temperature <= 25) {
        return {
            top: "T-shirt",
            outerwear: "Light sweater",
            bottoms: "Light pants or shorts",
            footwear: "Sneakers or breathable shoes",
            accessories: ["Sunglasses", "Hat"],
            explanation: "Warm weather calls for lightweight clothing.",
        };
    }

    //hot
    return {
        top: "Light T-shirt, tank top, or dress",
        outerwear: "None",
        bottoms: "Shorts, flowy pants, or skirt",
        footwear: "Breathable shoes",
        accessories: ["Sunglasses", "Hat"],
        explanation: "Hot temperatures call for breathable clothing.",
    };
    
}

//adjust recommendation based on rain or wind
export function adjustedOutfit(
    outfit: OutfitRecommendation,
    weather: WeatherFactors
): OutfitRecommendation {
    //copy recommendation to avoid changing the og
    const adjustedOutfit: OutfitRecommendation = {
        ...outfit,
        accessories: [...outfit.accessories],
    };

    //recommend rain protection if likely
    if (weather.precipitationProbability >= 60) {
        adjustedOutfit.accessories.push("Umbrella");

        if (weather.feelsLike <= 18) {
            adjustedOutfit.outerwear = "Waterproof jacket";
        }

        adjustedOutfit.explanation += " Rain is likely, so bring protection.";

    }

    //wind protection
    if (weather.windSpeed >= 30) {
        if (
            weather.precipitationProbability < 60 && 
            weather.feelsLike <= 18
        ) {
            adjustedOutfit.outerwear = "Wind-resistant jacket";
        }

        adjustedOutfit.explanation += " Strong winds may make it feel colder."
    }

    return adjustedOutfit;

}

//wrapper func to get complete weather based recomemendation
export function getWeatherOutfitRecommendation(
    weather: WeatherFactors
): OutfitRecommendation {

    const baseOutfit = getOutfitRecommendation(weather);
    const finalOutfit = adjustedOutfit(baseOutfit, weather);

    return finalOutfit;
}