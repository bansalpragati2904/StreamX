
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/settings.css";
import Navbar from "../components/Navbar";

function Settings() {
    const navigate = useNavigate();

    const savedUser = JSON.parse(
        localStorage.getItem("streamx-user") || "{}"
    );

    const [email, setEmail] = useState(
        localStorage.getItem("userEmail") || savedUser.email || "user@gmail.com"
    );

    const [password, setPassword] = useState(
        localStorage.getItem("userPassword") || savedUser.password || ""
    );

    const [selectedPlan, setSelectedPlan] = useState(
        localStorage.getItem("selectedPlan") || ""
    );

    const [planPrice, setPlanPrice] = useState(
        localStorage.getItem("planPrice") || ""
    );

    const [autoplay, setAutoplay] = useState(
        localStorage.getItem("autoplay") === "true"
    );

    const [quality, setQuality] = useState(
        localStorage.getItem("quality") || "Auto"
    );

    const [notification, setNotification] = useState(
        localStorage.getItem("notification") === "true"
    );

    const [pageMessage, setPageMessage] = useState("");
    const [emailMessage, setEmailMessage] = useState("");
    const [passwordMessage, setPasswordMessage] = useState("");

    const [emailModal, setEmailModal] = useState(false);
    const [passwordModal, setPasswordModal] = useState(false);

    const [newEmail, setNewEmail] = useState(email);
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // LOGOUT
    function logout() {
        localStorage.removeItem("streamx-logged-in");
        navigate("/login");
    }

    // CHANGE EMAIL
    function saveEmail() {
        const value = newEmail.trim();

        if (value === "") {
            setEmailMessage("Please enter your email.");
            return;
        }

        if (!value.endsWith("@gmail.com")) {
            setEmailMessage("Please enter a valid Gmail address.");
            return;
        }

        setEmail(value);
        localStorage.setItem("userEmail", value);

        const updatedUser = {
            ...savedUser,
            email: value
        };

        localStorage.setItem(
            "streamx-user",
            JSON.stringify(updatedUser)
        );

        setEmailModal(false);
        setEmailMessage("");
        setPageMessage("Email updated successfully.");
    }

    // CHANGE PASSWORD
    function savePassword() {
        if (newPassword === "") {
            setPasswordMessage("Please enter a new password.");
            return;
        }

        if (!/^[a-zA-Z0-9]+$/.test(newPassword)) {
            setPasswordMessage(
                "Password must contain only letters and numbers."
            );
            return;
        }

        if (
            !/[a-zA-Z]/.test(newPassword) ||
            !/[0-9]/.test(newPassword)
        ) {
            setPasswordMessage(
                "Password must contain both letters and numbers."
            );
            return;
        }

        if (newPassword !== confirmPassword) {
            setPasswordMessage("Passwords do not match.");
            return;
        }

        setPassword(newPassword);
        localStorage.setItem("userPassword", newPassword);

        const updatedUser = {
            ...savedUser,
            password: newPassword
        };

        localStorage.setItem(
            "streamx-user",
            JSON.stringify(updatedUser)
        );

        setPasswordModal(false);
        setPasswordMessage("");
        setNewPassword("");
        setConfirmPassword("");

        setPageMessage("Password updated successfully.");
    }

    // SELECT PLAN
    function choosePlan(price, name) {
        setSelectedPlan(name);
        setPlanPrice(price);

        localStorage.setItem("selectedPlan", name);
        localStorage.setItem("planPrice", price);

        setPageMessage(name + " Plan selected successfully!");
    }

    // SAVE SETTINGS
    function saveSettings() {
        localStorage.setItem("autoplay", autoplay);
        localStorage.setItem("quality", quality);
        localStorage.setItem("notification", notification);

        setPageMessage("Settings saved successfully.");
    }

    return (
        <div className="settings-page">

            {/* SHARED NAVBAR */}
            <Navbar />

            <div className="container">

                <h2>⚙️ Settings</h2>

                <p className="description">
                    Manage your StreamX account and preferences.
                </p>

                <div className="settings-message">
                    {pageMessage}
                </div>

                <div className="settings-box">

                    {/* ACCOUNT SETTINGS */}
                    <div className="setting-section">

                        <h3>👤 Account Settings</h3>
                        <p>Manage your account information.</p>

                        <div className="account-option">
                            <strong>Current Email</strong>
                            <p>{email}</p>

                            <button onClick={() => {
                                setNewEmail(email);
                                setEmailModal(true);
                            }}>
                                Change Email
                            </button>
                        </div>

                        <div className="account-option">
                            <strong>Password</strong>
                            <p>Your password is protected.</p>

                            <button onClick={() => {
                                setNewPassword("");
                                setConfirmPassword("");
                                setPasswordModal(true);
                            }}>
                                Change Password
                            </button>
                        </div>

                    </div>

                    {/* SUBSCRIPTION PLANS */}
                    <div className="setting-section">

                        <h3>💳 Choose Your StreamX Plan</h3>
                        <p>Select a plan to enjoy StreamX content.</p>

                        <div className="plans">

                            <div className="plan-card">
                                <h4>Basic</h4>
                                <div className="price">₹399</div>
                                <p>Monthly Plan</p>
                                <p>✓ HD Streaming</p>
                                <p>✓ Basic Content</p>

                                <button onClick={() => choosePlan(399, "Basic")}>
                                    Choose ₹399
                                </button>
                            </div>

                            <div className="plan-card popular">
                                <span className="popular-badge">POPULAR</span>
                                <h4>Standard</h4>
                                <div className="price">₹699</div>
                                <p>Monthly Plan</p>
                                <p>✓ Full HD Streaming</p>
                                <p>✓ More Content</p>
                                <p>✓ Multiple Devices</p>

                                <button onClick={() => choosePlan(699, "Standard")}>
                                    Choose ₹699
                                </button>
                            </div>

                            <div className="plan-card">
                                <h4>Premium</h4>
                                <div className="price">₹1299</div>
                                <p>Monthly Plan</p>
                                <p>✓ 4K Streaming</p>
                                <p>✓ All Content</p>
                                <p>✓ Multiple Devices</p>

                                <button onClick={() => choosePlan(1299, "Premium")}>
                                    Choose ₹1299
                                </button>
                            </div>

                        </div>

                        <div className="selected-plan">
                            {selectedPlan
                                ? `✓ Current Plan: ${selectedPlan} - ₹${planPrice} per month`
                                : "No plan selected."}
                        </div>

                    </div>

                    {/* PLAYBACK SETTINGS */}
                    <div className="setting-section">

                        <h3>▶️ Playback Settings</h3>

                        <label>
                            <input
                                type="checkbox"
                                checked={autoplay}
                                onChange={(e) => setAutoplay(e.target.checked)}
                            />
                            Autoplay next episode
                        </label>

                        <label>
                            Video Quality:

                            <select
                                value={quality}
                                onChange={(e) => setQuality(e.target.value)}
                            >
                                <option value="Auto">Auto</option>
                                <option value="1080p">1080p</option>
                                <option value="720p">720p</option>
                                <option value="480p">480p</option>
                            </select>
                        </label>

                    </div>

                    {/* NOTIFICATIONS */}
                    <div className="setting-section">

                        <h3>🔔 Notifications</h3>
                        <p>Choose whether you want notifications.</p>

                        <label>
                            <input
                                type="checkbox"
                                checked={notification}
                                onChange={(e) => setNotification(e.target.checked)}
                            />
                            Receive notifications
                        </label>

                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="settings-buttons">

                        <button onClick={saveSettings}>
                            💾 Save Settings
                        </button>

                        <button onClick={logout}>
                            🚪 Logout
                        </button>

                    </div>

                </div>

            </div>

            {/* EMAIL MODAL */}
            {emailModal && (
                <div className="modal">
                    <div className="modal-box">

                        <h2>📧 Change Email</h2>
                        <p>Enter your new Gmail address.</p>

                        <input
                            type="email"
                            placeholder="example@gmail.com"
                            value={newEmail}
                            onChange={(e) => setNewEmail(e.target.value)}
                        />

                        <p className="modal-message">{emailMessage}</p>

                        <div className="modal-buttons">
                            <button onClick={saveEmail}>
                                Save Email
                            </button>

                            <button
                                className="cancel-button"
                                onClick={() => {
                                    setEmailModal(false);
                                    setEmailMessage("");
                                }}
                            >
                                Cancel
                            </button>
                        </div>

                    </div>
                </div>
            )}

            {/* PASSWORD MODAL */}
            {passwordModal && (
                <div className="modal">
                    <div className="modal-box">

                        <h2>🔐 Change Password</h2>
                        <p>Enter your new password.</p>

                        <input
                            type="password"
                            placeholder="New password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                        />

                        <input
                            type="password"
                            placeholder="Confirm password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />

                        <p className="modal-message">{passwordMessage}</p>

                        <div className="modal-buttons">
                            <button onClick={savePassword}>
                                Save Password
                            </button>

                            <button
                                className="cancel-button"
                                onClick={() => {
                                    setPasswordModal(false);
                                    setPasswordMessage("");
                                }}
                            >
                                Cancel
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}

export default Settings;
