import React from "react";

class Array extends React.Component{
    constructor(){
        super()
        
        this.state=['Ford','Audi','BMW']

    }
    render(){
        return(
            <>
                <ul>
                    {this.state.map((val)=>
                    <>
                    <li>I am a {val} Car</li>
                    </>
                    

                    )}
                </ul>
            </>
        )
    }

}
export default Array;