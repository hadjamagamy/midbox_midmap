import { Link } from "@inertiajs/react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

export default function MainLayout({ children }) {

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Main Content */}
            <main>{children}</main>

            {/* Footer */}
            <Footer />
        </div>
    );
}
