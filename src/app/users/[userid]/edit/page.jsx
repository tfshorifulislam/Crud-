import { updateUser } from '@/app/lib/actions';
import { getUserById } from '@/app/lib/data';
import { Button, Input, Label, TextField } from '@heroui/react';
import React from 'react';

const UserEditPage = async ({ params }) => {
    const { userid } = await params;
    const user = await getUserById(userid);
    console.log(user, 'User Data for Edit Page');

    const updateUserWrapper = async (formData) => {
        'use server';
        return updateUser(userid, formData);
    };


    return (
        <div>
            <h1>Edit User:</h1>
            <div className="max-w-md mx-auto mt-10">
                <form
                action={updateUserWrapper}

                    className="flex flex-col gap-4">
                    <TextField className="w-full" name="name" type="text" defaultValue={user.name}>
                        <Label>Name</Label>
                        <Input placeholder="Enter your name" />
                    </TextField>
                    <TextField className="w-full" name="email" type="email" defaultValue={user.email}>
                        <Label>Email</Label>
                        <Input placeholder="Enter your email" />
                    </TextField>
                    <TextField className="w-full" name="role" type="text" defaultValue={user.role}>
                        <Label>Role</Label>
                        <Input placeholder="Enter your role" />
                    </TextField>
                    <div className="flex justify-end gap-2 mt-4">
                        <Button slot="close" variant="secondary">
                            Cancel
                        </Button>
                        <Button slot="close" type="submit">
                            Create User
                        </Button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default UserEditPage;