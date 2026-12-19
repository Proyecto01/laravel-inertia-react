import { Link } from '@inertiajs/react'
import AppLayout from '@/layouts/app-layout';

export default function About() {
    return (
    <AppLayout>
        <h1>About</h1>
        <div>Welcome to the About page!</div>
        <Link href="/">Home</Link>
    </AppLayout>
    );
}
