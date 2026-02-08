/*function signature/sample */
function gonoVote(array) {
   let arr1 = [];
   let arr2 = [];
 if(Array.isArray(array)){
    for( let vote of array){
      if(vote === "ha"){
            arr1.push(vote);
      }
      else if(vote === "na"){
            arr2.push(vote);
      }
      
      }
      if(arr1.length > arr2.length){
            return true;
      }
      else if (arr1.length < arr2.length){
            return false
      }
      else{return "equal"}
    }
  else{return "Invalid"}

     
 
}

let votes =12345;
let result = gonoVote(votes);
console.log(result)


