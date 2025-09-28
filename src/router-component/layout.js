
import Footer from "./footer";
import Header from "./header";
import Section from "./section";
import Nav from "./nav";
function Layout(){
    return(
        <>
        <Header/>
        <Nav/>
        <section >
            <Section/>
        </section>
        <Footer/>
           
        
        </>
    )
}
export default Layout;