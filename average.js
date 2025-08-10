function getAverage(scores) {
let much = scores.length;
let total = 0;
for(let i = 0; i < much; i++){
total += scores[i];
}
let result = total/much;
console.log(result);
}

console.log(getAverage([92, 88, 12, 77, 57, 100, 67, 38, 97, 89]));
console.log(getAverage([45, 87, 98, 100, 86, 94, 67, 88, 94, 95]));