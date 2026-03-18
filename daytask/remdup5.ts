function remDup(input:string):number{
    let vow =new Set(["a","e","i","o","u"]);
    let freq:Record<string,number> ={}
    for(let ch of input.toLowerCase()){
        if(vow.has(ch)){
            freq[ch]=(freq[ch]?? 0)+1;
        }
    }
    let count:number =0;
    for(let h of vow){
        if(freq[h]===1)count++;
    }
    return count;
}

console.log(`${remDup("Correspondence")} unique vowels`);