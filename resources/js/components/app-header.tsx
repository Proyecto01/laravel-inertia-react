import { Link } from "@inertiajs/react";
import AppHeaderLink from "./app-header-link";
import AppHeaderLogo from "./app-header-logo";
import { Button } from "./ui/button";

export default function AppHeader() {
    return (
        <header>
            <div className="max-w-4xl mx-auto py-8 px-4">
                <nav className="flex items-center justify-between">
                    <AppHeaderLogo />
                    <div className="flex space-x-6 items-center">
                        <Button>
                            <Link href="/posts/create">Add Post</Link>
                        </Button>
                        <AppHeaderLink href="/about">About</AppHeaderLink>
                        <AppHeaderLink href="/">Home</AppHeaderLink>
                        <AppHeaderLink href="/posts">Posts</AppHeaderLink>
                    </div>
                </nav>
            </div>
        </header>
    );
}
