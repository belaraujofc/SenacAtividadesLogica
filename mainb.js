let arr =[3,4,5,6];
let modifiedArr= arr.map(function(element){
    return element*3;
});

console.log(modifiedArr);

let multi = (arr + modifiedArr);

arr.push(multi);

for(let i=0; i<arr.length; i++){
    console.log(arr[i]);
}
