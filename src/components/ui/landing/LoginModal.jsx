import React from "react";
import theme from "../../theme";

const LoginModal = ({
  showLogin,
  setShowLogin,
  loginData,
  setLoginData,
  handleLogin,
}) => {
    if (!showLogin) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl p-8 w-100 shadow-xl relative">

            <button
            onClick={() => setShowLogin(false)}
            className="absolute top-3 right-4 text-xl"
            >
            ✕
            </button>

            <h2 className="text-2xl font-bold mb-6 text-center">
            Admin Login
            </h2>

            <form onSubmit={handleLogin} className="space-y-4">

            <input
                type="text"
                placeholder="Username"
                className="w-full border rounded-lg px-4 py-3"
                value={loginData.username}
                onChange={(e) =>
                setLoginData({
                    ...loginData,
                    username: e.target.value,
                })
                }
            />

            <input
                type="password"
                placeholder="Password"
                className="w-full border rounded-lg px-4 py-3"
                value={loginData.password}
                onChange={(e) =>
                setLoginData({
                    ...loginData,
                    password: e.target.value,
                })
                }
            />

            <button
                type="submit"
                className={`w-full ${theme.class.buttonPrimary} py-3 rounded-lg`}
            >
                Login
            </button>

            </form>

        </div>
        </div>
    );
};

export default LoginModal;