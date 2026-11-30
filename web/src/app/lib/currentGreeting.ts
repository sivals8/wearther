//based on hour index change greeting
interface CurrentGreeting{
    message: string;
}

export function getGreeting (hourlyIndex: number ): CurrentGreeting{

    if(hourlyIndex >= 3 && hourlyIndex < 12)
    {
        return {message: "Good Morning!"};
    }
    else if (hourlyIndex >= 12 && hourlyIndex < 17)
    {
        return {message: "Good Afternoon!"};
    }
    else 
    {
        return {message: "Good Evening!"};
    }

    
}