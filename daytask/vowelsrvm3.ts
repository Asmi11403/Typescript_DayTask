function remVowDup(input:string):string{
    let vow =new Set(["a","e","i","o","u"]);
    let freq:Record<string,number> ={}
    let re:string =""
    for(let ch of input.toLowerCase()){
        if(vow.has(ch)){
            freq[ch]=(freq[ch]?? 0)+1;
        }
    }
    for(let ch of input.toLowerCase()){
        if(vow.has(ch)){
            if(freq[ch]==1){
                re+=ch;
            }
        }else{
            re+=ch;
        }
    }
    return re;
}

console.log(remVowDup("Correspondence"));