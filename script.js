// login button
document.getElementById("loginButton").
    addEventListener('click', function (e) {
        e.preventDefault()
        
        const mobileNumber = 12345678910
        const pinNumber = 1234

        const mobileNumbervalue = document.getElementById("Mobile-Number").value;
        const mobileNumbervalueConverted = parseInt(mobileNumbervalue)
               

        const pinNumbervalue = document.getElementById("Pin-Number").value
        const pinNumbervalueConverted = parseInt(pinNumbervalue)
        
         console.log(mobileNumbervalueConverted, pinNumbervalueConverted)

        // console.log(mobileNumbervalueConverted, pinNumbervalueConverted)
        
        if(mobileNumbervalueConverted === mobileNumber && pinNumbervalueConverted === pinNumber){
            window.location.href="./second.html"
        }
        else{
            alert("invalid pin")
        }

    })