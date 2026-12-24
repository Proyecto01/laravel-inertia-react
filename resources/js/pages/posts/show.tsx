import { Link } from '@inertiajs/react'
import AppLayout from '@/layouts/app-layout';
import { Post } from '@/types';

interface PostShowProps {
    post: Post;
};

export default function PostsShow({ post }: PostShowProps) {
    return (
        <AppLayout>
            <h1>{post.title}</h1>
            <div>{post.body}</div>
            <Link href="/about">About</Link>
        </AppLayout>
    );
}

