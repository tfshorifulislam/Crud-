import React from 'react';

const userDetailPage = async ({params}) => {
    const { userid } = await params;
    const user = await getUsers(userid);
    console.log(user);

    return (
        <div>
            <h1>User Details</h1>
        </div>
    );
};

export default userDetailPage;