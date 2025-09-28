import react from "react";
import Funcom from "./funcom";
class Clscom extends react.Component{
    constructor(){
        super();
        this.state=[{name:'gopi',age:'21'

        },{name:'seeman',age:'30'}]
    }
    render(){
        return(
            <>
                <Funcom value={this.state}/>
            </>
        )
    }
}
export default Clscom;