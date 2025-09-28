import Paris from "./paris";
import Tokiyo from "./tokiyo";
import Main from "./main";
import London from "./london";
import Footer from "./footer";
import Header from "./header";
import Nav from "./nav";
import { BrowserRouter,Route,Routes,Link } from "react-router-dom";
import Layout from "./layout";

function Routerreact(){
    return(
        <>
        <BrowserRouter>
                <nav>
                    
                        
                       <button><Link to='/'>london</Link></button> 
                        <button><Link to='/paris'>paris</Link></button> 
                       <button> <Link to='/Tokya'>tokya</Link></button> 
                    
                 
                </nav>
               
                <Routes>
                   <Route path="/" element={<Layout/>}/>
                    <Route path="/" element={<Tokiyo/>}>
                    <Route path="/london" element={<London/>}/>
                    <Route path="/paris" element={<Paris/>}/>
                    </Route>
                   
                </Routes>
            </BrowserRouter>
        </>
    )
}
export default Routerreact;