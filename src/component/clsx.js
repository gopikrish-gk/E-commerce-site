import react from "react";
import Funy from "./funy";

class Clsx extends react.Component {
    constructor() {
        super();

        this.state = { sea: false }

    }


    Handlesub() {
        
        this.setState({ sea: true })
    }
    render() {

        return (
            <>
                <></>
                <button onClick={() => this.Handlesub()}>change</button>
                <Funy value={this.state.sea} />
            </>
        )
    }
}
export default Clsx;