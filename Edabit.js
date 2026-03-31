function caesarCipher(s, k) {
	let alpha= ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
	let pos
    let newValue=""
    for(let i =0; i<s.length;i++){
        if (alpha.indexOf(s[i].toLowerCase())==-1){
                newValue=newValue+s[i]
        }else{
            if(alpha.indexOf(s[i])==-1){
                pos = alpha.indexOf(s[i].toLowerCase())
                newValue= newValue + alpha[(pos+k) % alpha.length].toLocaleUpperCase()
            }else{
                pos = alpha.indexOf(s[i])
                newValue= newValue + alpha[(pos+k) % alpha.length]
            }
        }
    }

    return newValue
}
console.log(caesarCipher("Apples are-good.", 3))