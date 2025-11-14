import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import AdminLayout from "./layout/admin";
import Dashboard from "./pages/admin";
import PerawatLayout from "./layout/perawat";
import FormPasien from "./pages/perawat/formPasien";
import DataPasien from "./pages/perawat/dataPasien";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* 👇 default route ke login */}
                <Route path="/" element={<Navigate to="/login" replace />} />

                {/* Halaman Auth */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Halaman admin (kalau nanti dibutuhkan) */}
                <Route
                    path="/admin"
                    element={
                        
                            <AdminLayout />
                    
                    }
                >
                    <Route index element={<Dashboard />} />
                </Route>

   <Route path="/perawat" element={<PerawatLayout />} />

{/* FORM & DATA TIDAK DIBAWAH PERAWAT */}
<Route path="/formPasien" element={<FormPasien />} />
<Route path="/dataPasien" element={<DataPasien />} />



                {/* fallback route */}
                <Route path="*" element={<h1>404 - Halaman tidak ditemukan</h1>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
