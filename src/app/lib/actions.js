import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";




export const createUser = async (formData) => {
    'use server';
    const newUser = Object.fromEntries(formData.entries());
    console.log(newUser, 'New User Data');

    const res = await fetch("http://localhost:5000/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newUser)
    });
    const data = await res.json();
    console.log(data, 'Created User Response');
    revalidatePath("/users");
    return data;
};






export const updateUser = async (userid,formData) => {
    'use server';
    const updatedUser = Object.fromEntries(formData.entries());

    const res = await fetch(`http://localhost:5000/users/${userid}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedUser)
    });
    const data = await res.json();
    console.log(data, 'Updated User Response');
    
        revalidatePath("/users");
        redirect('/users');
    
};




export const deleteUser = async (userid) => {
    'use server';
    const res = await fetch(`http://localhost:5000/users/${userid}`, {
        method: "DELETE"
    });
    const data = await res.json();
    console.log(data)
    if (data.deletedCount > 0) {
        revalidatePath("/users");
    }
    return data;
}