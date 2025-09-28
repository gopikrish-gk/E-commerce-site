import { render } from "@testing-library/react";
import React from "react";


class Arrayobj extends React.Component{
    constructor(){
        super()
        this.state=[{name:'gopi',age:'21'

        },{name:'seeman',age:'30'}]

    }
    render()
    {
        return(
            <>
            <ul>
            {this.state.map((val)=>
            <>
            <li>{val.name}</li>
            <li>{val.age}</li>
            
            </>
            
        ) }
            </ul>
            </>
        )
    }
}
export default Arrayobj;