import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import { Toaster } from "@/components/ui/sonner";

function App() {
    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                </Routes>
            </BrowserRouter>
            <Toaster
                theme="dark"
                position="top-center"
                toastOptions={{
                    style: {
                        background: "rgba(20,22,26,0.9)",
                        border: "1px solid rgba(0,209,143,0.3)",
                        color: "#F5F7FA",
                        backdropFilter: "blur(20px)",
                    },
                }}
            />
        </div>
    );
}

export default App;
