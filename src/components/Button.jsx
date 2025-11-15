
export default function ({title , stateUpadaterFn}){
    return(
       <>
       <button className={title === "generate password" ? "generateBtn" :"copyBtn" } onClick={stateUpadaterFn}>{title}</button>
       </>
    )
}