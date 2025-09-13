import {createBrowserRouter} from "react-router-dom";
import App from "../App";
import UserSignupPage from "../Pages/UserSignupPage";
import Dashboard from "../Components/Dashboard"
import SignUpWithGoogle from "../Components/SignUpWithGoogle";
import Login from "../Pages/Login"

export const myRouter = createBrowserRouter([
    {
        path:"/",
        element :<App/>,
        children:[
            {
                index:true,
                element:<UserSignupPage/>
            },
            {
                path:"sign-up-google",
                element:<SignUpWithGoogle/>
            },
            {
                path:"login",
                element:<Login/>

            },
            {
                path:"dashboard",
                element:<Dashboard/>
            }
        ]
    }
]);