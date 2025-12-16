import { useEffect } from "react";
import { Button } from "~/components/ui/button";
import { useUserStore } from "~/stores/useUserStore";

const ProfilePage = () => {
  const { user, loading, fetchUser } = useUserStore();

  useEffect(() => {
    if (loading && !user) {
      fetchUser();
    }
  }, [loading, user, fetchUser]);
  return (
    <section className="w-full py-16 bg-[#F9FAFB]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* HEADER */}
          <div className="bg-[#0284C7] px-6 py-4">
            <h1 className="text-white font-[Instrument_Sans] font-semibold text-lg">
              View Profile
            </h1>
          </div>

          {/* CONTENT */}
          <div className="p-8 font-[Inter]">
            {/* PROFILE HEADER */}
            <div className="flex items-center gap-4 mb-8">
              <img
                src="https://avatar.iran.liara.run/public"
                alt="avatar"
                className="w-20 h-20 rounded-full object-cover"
              />
              <div>
                <h2 className="font-semibold text-lg text-[#111827]">
                  {user?.name}
                </h2>
                <p className="text-sm text-[#6B7280]">
                  {user?.role.replace("-", " ").toUpperCase()}
                </p>
              </div>
            </div>

            {/* FORM */}
            <div className="grid grid-cols-2 gap-6 mb-10">
              {/* NAME */}
              <div>
                <label className="block text-sm text-[#374151] mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={user?.name}
                  disabled
                  className="w-full rounded-md bg-[#F9FAFB] border border-[#E5E7EB] px-4 py-2 text-sm text-[#6B7280]"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="block text-sm text-[#374151] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={user?.email}
                  disabled
                  className="w-full rounded-md bg-[#F9FAFB] border border-[#E5E7EB] px-4 py-2 text-sm text-[#6B7280]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;
