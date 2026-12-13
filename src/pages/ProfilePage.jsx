
import { useEffect, useState } from "react";
import { auth } from "../firebase/auth";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        navigate("/");
        return;
      }

      await user.reload();

      if (!user.emailVerified) {
        await auth.signOut();
        navigate("/LoginPage");
        return;
      }

      setUser(user);
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await auth.signOut();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-8 sm:px-6">

      {/* Profile Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-200 p-5 sm:p-6">

        {/* User Information */}
        <div className="flex flex-col sm:flex-row items-center sm:items-center gap-3 sm:gap-4 text-center sm:text-left">

          {/* Profile Avatar */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center rounded-full bg-gray-200 text-gray-700 text-2xl sm:text-3xl font-semibold">
            {user?.displayName?.charAt(0).toUpperCase() || "U"}
          </div>

          {/* Name and Email */}
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 break-words">
              {user?.displayName || "User"}
            </h2>

            <p className="text-xs sm:text-sm text-gray-500 break-all mt-1">
              {user?.email}
            </p>
          </div>

        </div>

        {/* Divider */}
        <div className="my-5 sm:my-6 border-t border-gray-200"></div>

        {/* Account Information */}
        <div className="space-y-4 text-sm text-gray-700">

          <div className="flex justify-between items-center gap-3">
            <span className="text-gray-500">
              Account Status
            </span>

            <span className="text-green-600 font-medium">
              Active
            </span>
          </div>

          <div className="flex justify-between items-center gap-3">
            <span className="text-gray-500">
              Email Verified
            </span>

            <span className="text-blue-600 font-medium">
              Yes
            </span>
          </div>

        </div>

        {/* Logout Button */}
        <div className="mt-6">

          <button
            onClick={handleLogout}
            className="w-full py-2.5 sm:py-3 rounded-lg bg-gray-900 text-white text-sm sm:text-base font-medium hover:bg-black transition"
          >
            Logout
          </button>

        </div>

      </div>
    </div>
  );
}

export default Profile;
