import React from 'react';
import { getUsers } from '../lib/data';
import UsersTabls from '@/components/UsersTabls';
import { createUser, deleteUser } from '../lib/actions';
import CreateUserModal from '@/components/CreateUserModal';

const UserPage = async () => {
    const users = await getUsers();
    return (
        <div>
            <div className="flex items-center justify-between mb-10">
                <h1 className="text-2xl font-bold mb-10">Users Management: {users.length}</h1>
                <CreateUserModal createUser={createUser} />

            </div>
            <UsersTabls users={users} deleteUserAction={deleteUser} />
        </div>
    );
};

export default UserPage;