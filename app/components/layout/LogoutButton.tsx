import { useNavigate } from 'react-router';
import { useLogout } from '~/hooks/api/auth/useLogout';
import { queryClient } from '~/lib/react-query/client';
import { useUserStore } from '~/stores/useUserStore';

export default function LogoutButton() {
    const navigate = useNavigate();
    const { mutate: logout, isPending } = useLogout()
    const { logout: logoutState } = useUserStore()

    const handleLogout = () => {
        logout(undefined, {
            onSuccess: () => {
                queryClient.clear();
                logoutState();
                navigate('/');
            },

            onError: (error) => {
                console.error("Logout failed, but logging out client-side anyway:", error);
                logoutState();
                queryClient.clear();
                navigate('/');
            }
        });
    };

    return (
        <button
            onClick={handleLogout} disabled={isPending}
            className="flex items-center gap-2 rounded-md px-6 py-3 text-white transition-all font-[Inter] text-center text-sm hover:bg-accent w-full"
        >
            {isPending ? 'Logging out...' : 'Log Out'}
        </button>
    );
}