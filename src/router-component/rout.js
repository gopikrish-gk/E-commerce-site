
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Saree from "./saree";
import Clothes from "./clothes";
import Jewellery from "./jewellery";
import Login from "./login";
import Register from "./register";
import Homepage from "./homepage";
import Electronic from "./electronic";
import Layout from "./layout";
import Productdetails from "./productdetails";


function Rout() {
    return (
        <>

            <BrowserRouter>
                <Routes>
                    <Route element={<Layout />}>
                        <Route index path="/" element={<Homepage />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/saree" element={<Saree />} />
                        <Route path="/product/:id" element={<Productdetails/>} />
                        <Route path="/clothes" element={<Clothes />} />
                        <Route path="/jewellery" element={<Jewellery />} />
                        <Route path="/electronic" element={<Electronic />} />
                    </Route>

                </Routes>

            </BrowserRouter>


        </>
    )
}
export default Rout;