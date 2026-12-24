import { Form, Link } from '@inertiajs/react'
import AppLayout from '@/layouts/app-layout';
import { Post } from '@/types';


export default function PostsCreate() {
    return (
        <AppLayout>
            <h1 className="text-2xl font-bold text-gray-900 mb-3">Create Post</h1>
            <Form action="/posts" method="post" className="space-y-4">
                {( {errors} ) => (
                <>
                    <div className="mb-4">
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                            Title
                        </label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                        />
                        {errors.title && (
                            <p className="mt-2 text-sm text-red-600">{errors.title}</p>
                        )}
                    </div>
                    <div className="mb-4">
                        <label htmlFor="body" className="block text-sm font-medium text-gray-700">
                            Body
                        </label>
                        <textarea
                            id="body"
                            name="body"
                            rows={4}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                        />
                        {errors.body && (
                            <p className="mt-2 text-sm text-red-600">{errors.body}</p>
                        )}
                    </div>
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            Create Post
                        </button>
                    </div>
                </>)}
            </Form>
        </AppLayout>
    );
}

