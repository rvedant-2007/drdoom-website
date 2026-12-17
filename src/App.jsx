import { Hero } from "./comps/Hero";
import { Manifesto } from "./comps/Manifesto";
import { Latveria } from "./comps/Latveria";

function App() {
    return (
        <main className="min-h-screen w-full">
            <Hero />
            <Manifesto />
            <Latveria />
        </main>
    );
}

export default App;
