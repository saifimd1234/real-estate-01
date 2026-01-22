import { TextAnimation } from "@/components/animations/TextAnimation";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-grey-08 pt-[100px] px-5 lg:px-[162px]">
            <TextAnimation delay={0.1}>
                <h1 className="text-white text-[48px] font-semibold mb-6">Contact Us</h1>
            </TextAnimation>
            <p className="text-grey-60 text-lg">Get in touch with our expert team for any inquiries.</p>
        </main>
    );
}
