function usePassword(){
    return function(checkboxData , length ,  setError){
        // console.log(checkboxData);
        let password = "";
        let checkedBoxes = checkboxData.filter((ch)=>{
            return ch.state == true;
        })
        // console.log(checkedBoxes)
        if(checkedBoxes && checkedBoxes.length <= 0){
            setError("Please select atleast one option");
            return
        }
        
            
        let charSet ="";
        checkedBoxes.forEach((ch)=>{
            switch(ch.title){
                case "Include Uppercase Letters": charSet+="ABCDEFGHIJKLMNOPQRSTUV";
                break;
                case "Include Lowercase Letters" : charSet+="abcdefghijklmnopqrstuvwxyz";
                break;
                case "Include Numbers" : charSet+="1234567890"
                break;
                case "Include Symbols" : charSet+="~!@#$%^&*()?><+=-_;"
                break;
            }
        });
        console.log(charSet);
        for (let i = 0; i <length; i++) {

            password += charSet.charAt(Math.floor(Math.random()*charSet.length));
            
        }
        setError("")
        return password;

    }
}

export {usePassword};