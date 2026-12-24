import { Link } from '@inertiajs/react'
import AppLayout from '@/layouts/app-layout';
import { Post } from '@/types';

interface PostIndexProps {
    posts: Post[];
};

export default function PostsIndex({ posts }: PostIndexProps) {
    return (
        <AppLayout>
            <div className="space-y-4">
                <h1 className="text-2xl font-bold text-gray-900">Posts</h1>
                {posts.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-gray-500">No posts available.</p>
                    </div>
                ) : (
                    <div>
                        {posts.map((post) => (
                            <article key={post.id} className="border-b gorder-gray-200 pb-6 last:boder-b-0">
                                <h2 className="text-xl font-semibold mb-2">
                                    <Link href={`/posts/${post.id}`}>
                                        {post.title}
                                    </Link>
                                </h2>
                                <p className="text-gray-500 text-sm mb-2">
                                    By {post.user.name} on {new Date(post.created_at).toLocaleDateString()}
                                </p>
                                <p className="text-gray-600">
                                    {post.body.substring(0, 200)}
                                    {post.body.length > 200 && '...'}
                                </p>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}

