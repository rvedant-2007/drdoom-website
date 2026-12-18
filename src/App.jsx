import { Hero } from "./comps/Hero";
import { Manifesto } from "./comps/Manifesto";
import { Latveria } from "./comps/Latveria";
import { Footer } from "./comps/Footer";

function App() {
    return (
        <main className="min-h-screen w-full">
            <Hero />
            <Manifesto />
            <Latveria />
            <Footer />
        </main>
    );
}

export default App;
