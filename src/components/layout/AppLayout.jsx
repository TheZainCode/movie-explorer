import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
function AppLayout(){
    return(
        <div className="bg-gray-950 min-h-screen text-white">
            <Navbar />
            <main className="mt-16">
                <Outlet />
            </main>
        </div>
    )
}
export default AppLayout;