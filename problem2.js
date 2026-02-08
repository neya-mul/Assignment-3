function validOtp(otp) {
  let length = otp.length;

  
  if(typeof otp === "string"){
    if(length === 8 && otp.startsWith("ph")){
    return true
  }
     else{return false}
  }
  
    
  else{
    return "Invalid"
  }

}
let result = validOtp("ph454980")
console.log(result)
