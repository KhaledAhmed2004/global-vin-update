import Footer from "@/components/Footer";
import Header from "@/components/Header";
import VINSearchForm from "@/components/VINSearchForm";

export default function VinSearch() {
    return (
        <div className="min-h-screen bg-white">
            <Header />
            <VINSearchForm />
            <Footer />
        </div>
    );
}
