
function  analyzeText(str) {
    if(typeof str === 'string' && str.length > 0){
      let token = str.split(" ").join('').length
   let longwords = "";
   let word = str.split(" ")
     for (let i = 0; i < word.length; i++){
        if(word[i].length > longwords.length){
         longwords = word[i]
        }
     }
     return {longwords,
      token
     };
    }
    else{return "Invalid"}
}
 let result = analyzeText('I duiotyr riutfoir rouigfo');
 console.log(result)


