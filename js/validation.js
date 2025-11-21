function onlyFullNameFocus(){

    var eap = document.getElementById("full-name").value;

    if(eap.length == 0){
        produceResult("This Field is Required" , "full-namePrompt" , "red");
        document.getElementById("full-name").focus();
        return false;
    }

    if(eap.length == 15){
        produceResult("This Field is restricted to 15 characters including white spaces" , "full-namePrompt" , "red");
        document.getElementById("full-name").focus();
        return false;
    }
	
    if(eap.match(/^(\s)+$/g)){
        produceResult("Invalid, Cant have extra spaces","full-namePrompt","red");
        document.getElementById("full-namePrompt").focus();
        return false;
    }

    if(eap.match(/^[A-Za-z ]*$/)){

        produceResult(eap,"full-namePrompt","green");
        document.getElementById("").focus();
        return true;

    }

    produceResult("Invalid Input","full-namePrompt","red");
    document.getElementById("full-name").focus();
    return false;
}

function onlyEmailAddressFocus(){
    var email = document.getElementById("onlyEmailAddressField").value;
    if(email.length == 0){
        produceResult("Email is Required" , "onlyEmailAddressPrompt" , "red");
        document.getElementById("onlyEmailAddressField").focus();
        return false;
    }
  
    if(email.match(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/)){
        produceResult("Email is "+email , "onlyEmailAddressPrompt" , "green");
        document.getElementById("").focus();
        return true;
    }
    produceResult("Invalid Email" , "onlyEmailAddressPrompt" , "red");
    document.getElementById("onlyEmailAddressField").focus();
    return false;
}

function onlyPhoneNumberFocus(){
    var phonenumber = document.getElementById("onlyPhoneNumberField").value;
    if(phonenumber.length == 0){
        produceResult("Phone number is Required" , "onlyPhoneNumberPrompt" , "red");
        document.getElementById("onlyPhoneNumberField").focus();
        return false;
    }
    if(phonenumber.match(/^(\47-|\+47)?\d{8}$/)){
        produceResult("Phonenumber is "+phonenumber , "onlyPhoneNumberPrompt" , "green");
        document.getElementById("").focus();
        return true;
    }

    
    produceResult("Invalid phonenumber or formate" , "onlyPhoneNumberPrompt" , "red");
    document.getElementById("onlyPhoneNumberField").focus();
    return false;
}

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
function produceResult(message,promptLocation,color){

    document.getElementById(promptLocation).innerHTML = message;
    document.getElementById(promptLocation).style.color = color;
    document.getElementById(promptLocation).focus();

}                                                     //
//
function namefocus(location){
    var locFocus = document.getElementById(location).focus();;
}                                                                           //
///////////////////////////////////////////////////////////////////////////////////////////////////////////////

