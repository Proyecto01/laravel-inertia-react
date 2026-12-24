import AppHeader from "@/components/app-header";

interface AppLayoutProps {
    children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
    return (
        <div className="bg-gray-100 min-h-screen">
            <AppHeader />
            <main className="max-w-4xl mx-auto py-8 px-4">
                <div className="bg-white rounded-lg shadow-sm p-6">{children}</div>
            </main>
        </div>
    );
}
