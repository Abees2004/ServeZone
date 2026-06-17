// src/components/UserProfile.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserDetails } from "../redux/userSlice";

const UserProfile = () => {
    const dispatch = useDispatch();
    const { user, loading, error } = useSelector((state) => state.user);

    useEffect(() => {
        dispatch(fetchUserDetails());
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div>
            <h2>User Details</h2>
            <p>Username: {user?.username}</p>
            <p>Email: {user?.email}</p>
            <p>Role: {user?.role}</p>
        </div>
    );
};

export default UserProfile;
