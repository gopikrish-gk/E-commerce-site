
function Funcom(props){
    const val=props.value
    return(
        <>
            {val.map((obj)=>
            <>
            <div>
                <h2>{obj.name}</h2>
                <h2>{obj.age}</h2>
            </div>
            </>
            )}
        </>
    )
}
export default Funcom;