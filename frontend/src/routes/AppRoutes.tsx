import { Route, Routes } from "react-router-dom"
import LoginPage from "../pages/auth/LoginPage"


const AppRoutes = () => {
  return (
    <Routes>
        <Route path="/login" element={<LoginPage />}></Route>

        {/* dashboard */}
        <Route path=""></Route>
    </Routes>
  )
}

export default AppRoutes