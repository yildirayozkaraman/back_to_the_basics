function convertLength(length, from, to){
    if(from === "miles" && to === "km"){
        return length*1.6 + " km";
    }else if(from === "km" && to === "miles"){
        return length/1.6 + " miles";
    }else if(from === "miles" && to === "ft"){
        return length*5280 + " ft";
    }else if(from === "km" && to === "ft"){
        return length*3281 + " ft";
    }else if(from !== "km" || from !== "ft" || from !== "miles"){
        return `wtf is this ${from}`;
    }else if(to !== "km" || to !== "ft" || to !== "miles"){
        return `wtf is this ${to}`;
    }
}

console.log(convertLength(5, "miles", "km"));
console.log(convertLength(5, "miles", "ft"));
console.log(convertLength(5, "km", "ft"));
console.log(convertLength(30, "lbs", "lbs"));