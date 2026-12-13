
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/profile.css";
import Navbar from "../components/Navbar";

function Profile() {
    const navigate = useNavigate();

    const savedUser = JSON.parse(
        localStorage.getItem("streamx-user") || "{}"
    );

    const [name, setName] = useState(savedUser.name || "StreamX User");
    const [age, setAge] = useState(savedUser.age || "");
    const [message, setMessage] = useState("");

    function editProfile() {
        const updatedUser = {
            ...savedUser,
            name: name,
            age: age
        };

        localStorage.setItem(
            "streamx-user",
            JSON.stringify(updatedUser)
        );

        setMessage("Profile updated successfully!");
    }

    function logout() {
        localStorage.removeItem("streamx-logged-in");
        navigate("/login");
    }

    return (
        <div className="profile-page">

            {/* SHARED NAVBAR */}
            <Navbar />

            <div className="container">

                <h2>My Profile</h2>

                <p className="description">
                    Manage your StreamX profile and preferences.
                </p>

                <div className="profile-box">

                    <div className="profile-picture">
                        👤
                    </div>

                    <h2>{name}</h2>

                    <p className="profile-detail">
                        <strong>Age:</strong> {age || "Not added"}
                    </p>

                    <p className="profile-detail">
                        <strong>Email:</strong> {savedUser.email || "user@gmail.com"}
                    </p>

                    <div className="setting-section">

                        <h3>Profile Information</h3>

                        <p>
                            <strong>Favorite Genre:</strong> Action
                        </p>

                        <p>
                            <strong>Membership:</strong> StreamX Member
                        </p>

                        <p>
                            <strong>Account Status:</strong> Active
                        </p>

                    </div>

                    <p className="profile-message">
                        {message}
                    </p>

                    <div className="edit-profile-form">

                        <label>Name</label>

                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <label>Age</label>

                        <input
                            type="number"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                        />

                        <button onClick={editProfile}>
                            Save Changes
                        </button>

                    </div>

                    <button
                        className="logout-btn"
                        onClick={logout}
                    >
                        Logout
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Profile;
