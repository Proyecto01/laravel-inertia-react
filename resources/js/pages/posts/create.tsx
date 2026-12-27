import { Form, Link } from '@inertiajs/react'
import AppLayout from '@/layouts/app-layout';
import { Post } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { InputError } from '@/components/input-error';


export default function PostsCreate() {
    return (
        <AppLayout>
            <Card>
                <CardHeader>
                    <CardTitle>Create Post</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form action="/posts" method="post" className="space-y-4">
                    {( {errors} ) => (
                    <>
                        <div className="mb-4 space-y-4">
                            <Label htmlFor="title" className="block text-sm font-medium text-gray-700">
                                Title
                            </Label>
                            <Input
                                type="text"
                                id="title"
                                name="title"
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            />
                            <InputError message={errors.title}/>
                        </div>
                        <div className="mb-4 space-y-4">
                            <Label htmlFor="body" className="block text-sm font-medium text-gray-700">
                                Body
                            </Label>
                            <Textarea
                                id="body"
                                name="body"
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            />
                            <InputError message={errors.body}/>
                        </div>
                        <div className="flex justify-end">
                            <Button>Create Post</Button>
                        </div>
                    </>)}
                </Form>
                </CardContent>

            </Card>
        </AppLayout>
    );
}

