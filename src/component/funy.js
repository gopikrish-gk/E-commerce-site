import Clsx from "./clsx";
import Fund from "./fund";
import Funz from "./funz";
function Funy(props){
  
    const val=props.value;
 
//    const gopi=val?<Funz/>:<Fund/>
    let gopi=''
    if(val)
        return gopi=<Funz/>
    else
        return gopi=<Fund/>
return(
    <>
     {gopi}
    </>

    

)
}
export default Funy;