import { Link } from '@inertiajs/react'
import AppLayout from '@/layouts/app-layout';
import { Post } from '@/types';

interface PostShowProps {
    post: Post;
};

export default function PostsShow({ post }: PostShowProps) {
    return (
        <AppLayout>
            <h1 className="text-xl font-semibold mb-2">{post.title}</h1>
            <p className="text-gray-500 text-sm mb-2">
                By {post.user.name} on {new Date(post.created_at).toLocaleDateString()}
            </p>
            <p className="text-gray-600">{post.body}</p>
        </AppLayout>
    );
}

