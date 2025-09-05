// src/components/UserInfoCard.tsx
import React from "react";

interface UserInfo {
  twoFA: boolean;
  signupDate: string;
  lastLogin: string;
  ipAddress: string;
  os: string;
  browser: string;
}

interface UserInfoCardProps {
  user?: UserInfo; // optional, so we can show loading when undefined
  loading?: boolean; // loading state
}

const SkeletonLine = () => (
  <div className="h-4 bg-gray-700 rounded animate-pulse w-3/4 mb-2"></div>
);

const UserInfoCard: React.FC<UserInfoCardProps> = ({ user, loading }) => {
  return (
    <div className="bg-transparent text-gray-200 w-full max-w-2xl mx-auto p-6 md:p-8 rounded-xl border border-gray-700 shadow-sm">
      {/* Title */}
      <h3 className="text-xl font-bold mb-6 text-teal-500">
        Account Information
      </h3>

      {/* Info Grid */}
      <div className="grid grid-cols-1 gap-y-5">
        {loading || !user ? (
          // Skeleton Loader
          <>
            {[...Array(6)].map((_, i) => (
              <div key={i}>
                <SkeletonLine />
                <SkeletonLine />
              </div>
            ))}
          </>
        ) : (
          // User Info
          <>
            <div>
              <p className="text-gray-400 text-sm">2 Factor Authentication</p>
              <p className="text-gray-100 font-semibold">
                {user.twoFA ? "Enabled ✅" : "Disabled ❌"}
              </p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Sign Up Date</p>
              <p className="text-gray-100 font-semibold">{user.signupDate}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Last Login</p>
              <p className="text-gray-100 font-semibold">{user.lastLogin}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Your IP</p>
              <p className="text-gray-100 font-semibold">{user.ipAddress}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Operating System</p>
              <p className="text-gray-100 font-semibold">{user.os}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Browser</p>
              <p className="text-gray-100 font-semibold">{user.browser}</p>
            </div>
          </>
        )}
      </div>

      {/* Backend placeholder */}
      <div className="mt-6 text-xs text-gray-500 italic">
        {/* Backend: Replace dummy data with API response */}
        This info will auto-update from backend (API).
      </div>
    </div>
  );
};

export default UserInfoCard;
