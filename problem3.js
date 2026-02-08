function finalScore (omr) {
  

    let totalQuestions = 0;
    let rightAnswer = 1;
    let wrongAnsewer = 1;
    let skipped = 1;
    let correctedAnswer = 0
  for(let key in omr){
    totalQuestions = totalQuestions + omr[key];
}
  if(totalQuestions === 100){
     omr.wrong = omr.wrong * -1;
       for (let mark in omr){


        if((omr[mark] === omr.right))
        {
            rightAnswer = rightAnswer * omr.right
        }
        else if((omr[mark] === omr.wrong)){
            wrongAnsewer = wrongAnsewer * omr.wrong * 0.5 ;

        }
        else {
            skipped = skipped * omr.skip * 0
        }
        correctedAnswer = rightAnswer + wrongAnsewer + skipped;

       }
      return Math.round(correctedAnswer)
    }
    else{return "Invalid"}
   



         
}


let obj = { right: 30, wrong: 30, skip: 40 };


let result = finalScore(obj);
console.log(result)




