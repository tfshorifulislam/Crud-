import React from 'react';
import { getUsers } from '../lib/data';
import UsersTabls from '@/components/UsersTabls';

const UserPage = async () => {
    const users = await getUsers();
    return (
        <div>
            <h1 className="text-2xl font-bold mb-10">Users Management: {users.length}</h1>
            <UsersTabls users={users} />
        </div>
    );
};

export default UserPage;