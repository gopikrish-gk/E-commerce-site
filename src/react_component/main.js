import { Outlet } from "react-router-dom";

function Main() {
    return (
        <>
       <section>
    <article>
        <Outlet/>
    </article>
  </section>
        </>
    )
}
export default Main;