import { Link } from '@inertiajs/react'
import AppLayout from '@/layouts/app-layout';
import { Post } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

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
                            <Card key={post.id} className="border-b-0, rounded-none, last:border-b">
                                <CardHeader>
                                    <CardTitle>
                                        <Link href={`/posts/${post.id}`}>
                                            {post.title}
                                        </Link>
                                    </CardTitle>
                                    <CardDescription>
                                        By {post.user.name} on {new Date(post.created_at).toLocaleDateString()}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    {post.body.substring(0, 200)}
                                    {post.body.length > 200 && '...'}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}

