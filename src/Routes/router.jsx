import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../Pages/Home";
import categoryNews from "../Pages/categoryNews";

const router = createBrowserRouter(
    [
        {
            path:'/',
            element:<HomeLayout></HomeLayout>,
          children:[
            {
                path:"",
                Component:Home
                
            },
                        {
                path:"/category/:id",
                Component:categoryNews,
                loader:()=>fetch("/news.json")
            }
          ]
        
        
        },
        {
            path:"/auth",
            element: <h2>Authentication Layout</h2>
        },
        {
            path:"/news",
            element: <h2>News Layout</h2>
        },
        {
            path:"/*",
            element: <h2>Error 404</h2>
        }
    ]
)

export default router