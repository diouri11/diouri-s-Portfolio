import Navbar from "./layouts/Navbar";
import Home from "./pages/Home";
import Expertise from "./pages/Expertise";
import Projects from "./pages/Projects";

export default function App() {
    return (
        <>
            <Navbar />

            <main>
                <Home portrait="/profile_pic.jpg" />
                <Expertise />
                <Projects />

            </main>
        </>
    );
}