import { Outlet } from "react-router-dom";

import Nav from "./nav";
function Section() {
    return (
        <>
                
                <article class="section">
                    <Outlet />
                </article>
            

        </>
    )
}
export default Section;