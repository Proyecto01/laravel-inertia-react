import { Link } from "@inertiajs/react";


interface AppHeaderLinkProps {
    href: string;
    children: React.ReactNode;
}

export default function AppHeaderLink({ href, children }: AppHeaderLinkProps) {
    return (
        <Link href={href} className="text-gray-600 font-medium">
            {children}
        </Link>
    );
}
