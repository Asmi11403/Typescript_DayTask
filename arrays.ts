let names:string[]=["Asmi","Suga","Ravee","Saran","Selvi","Sarava"]
console.log(names)
console.log("Name :",names[0]) /// impppp ,,,printing sinle element in an array

for(let i:number =0;i<names.length;i++){
    console.log(`Name at index ${i} is ${names[i]}`);
}
// it allows the modifictaion of an array values


let arr: readonly number[]=[1,2,3,4,5,6,7];
// not allowing the modification 



//implemting the condintion to filter or map the values and making it to an new artay 

let num:number[] =[1,2,3,4,5];
let n1 = num.map((value)=> value*2);
console.log(n1);
// mapping with with samw index with new value 

let odd=num.filter((value)=> value%2 !== 0);
console.log(odd);

let sum = num.reduce((accumulator,currentValue)=> accumulator+currentValue,0);
console.log("sum of Array",sum); // imnitial value of accumulator is 
0;
 

// to apply all roles for an array 

num.forEach((value)=> console.log('value is',value))