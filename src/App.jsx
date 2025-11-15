import { useState } from "react"
import Button from "./components/Button";
import CheckBox from "./components/CheckBox";
import Strength from "./components/Strength";
import { usePassword } from "./hooks/generatePassword";

function App() {
  const passwordGeneratorFunc = usePassword();
  
  const [length, setLength] = useState(4);
  const [checkboxData, setCheckboxData] = useState([
    { title: "Include Uppercase Letters", state: false },
    { title: "Include Lowercase Letters", state: false },
    { title: "Include Numbers", state: false },
    { title: "Include Symbols", state: false }
  ]);
  const [password , setPassword] = useState(""); 
  const [error , setError] = useState(""); 
  const [copy , setCopy] =  useState(false);

  function handleCopy(){
    setCopy(true);
    setTimeout(()=>{
      setCopy(false);
    },1000);
  }

  if(copy){
    navigator.clipboard.writeText(password);
  }


  function getPassword(){
    // console.log(checkboxData);
      let password = passwordGeneratorFunc(checkboxData,length  ,setError);
      // console.log(password)
      setPassword(password);
  }

  function handleCharacterLength(e){
      setLength(e.target.value);
  }
  function handleCheckBoxData(e){
      let targetTitle = e.target.name;
      setCheckboxData(checkboxData.map((ch)=>{
        if(targetTitle === ch.title){
          return {...ch , state:!ch.state}
        }
        return ch;
      }))
  }

  return (
    <div className="container">

      { password && <div className="header">
      <span style={{color:"violet"}}> <b> {password} </b></span>
        <Button title={copy ? "copied" :"copy"} stateUpadaterFn={handleCopy}></Button>
      </div>

            }      <div className="charlength">
        <div className="content_character">
        <span>Character Length</span>
        <span>{length}</span>
        </div>
        <input type="range" min={4} max={20} onChange={(e)=>{handleCharacterLength(e)}} value={length}></input>
      </div>
      <div className="checkboxes">
        <CheckBox checkboxData={checkboxData} setCheckboxData={handleCheckBoxData}></CheckBox>
      </div>
      <div className="strength">
        <Strength password={password} ></Strength>
      </div>
      <div>
        {error &&
         <div className="errorMessage ">
              {error}
          </div>}
        <Button title="generate password" stateUpadaterFn={getPassword}></Button>
      </div>

    </div>
  )
}

export default App
