export default function({checkboxData , setCheckboxData}){
    return(
        <>
        {
            checkboxData.map((ch , idx)=>{
                return (
                    <div key={idx} className="checkbox">
                        <label>
                        <input  type="checkbox" className="data"  checked={ch.state} name={ch.title} onChange={(e)=>{setCheckboxData(e)}}></input>
                        {ch.title}</label>
                    </div>
                )
            })
        }
        </>
    )
}