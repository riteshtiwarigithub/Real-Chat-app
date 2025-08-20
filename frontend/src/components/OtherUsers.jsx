import React from 'react'
import OtherUser from './OtherUser';
import useGetOtherUsers from '../hooks/useGetOtherUsers';
import {useSelector} from "react-redux";

const OtherUsers = () => {
    // my custom hook
    useGetOtherUsers();
    const { otherUsers } = useSelector(store => store.user);

    // agar array hi nahi mila
    if (!Array.isArray(otherUsers) || otherUsers.length === 0) {
        return <div className="p-4 text-gray-500">No users found</div>;
    }

    return (
        <div className='overflow-auto flex-1'>
            {otherUsers.map((user) => (
                <OtherUser key={user._id} user={user} />
            ))}
        </div>
    )
}

export default OtherUsers
