import Navbar from "../_components/Navbar";
import Contact from "../_components/Contact";

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col font-sans">
      <Navbar />
      <main className="flex flex-1 items-center justify-center">
        <Contact />
      </main>
    </div>
  );
}
