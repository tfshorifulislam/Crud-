import { getUserById } from '@/app/lib/data';
import React from 'react';

const userDetailPage = async ({ params }) => {
    const { userid } = await params;
    const user = await getUserById(userid);
    console.log(user);

    return (
        <div>
            <h1>User Details: {user.name}</h1>
            <p>Email: {user.email}</p>
            <p>Role: {user.role}</p>
        </div>
    );
};

export default userDetailPage; 