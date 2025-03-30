"use client"
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { logOutAction } from '@/actions/auth.action';
import { Button } from '../ui/button';
import { useSessionStore } from '@/stores/session-store';

export default function LogoutButton() {
  const router = useRouter();
  const { signOut } = useSessionStore();

  const handleLogout = async () => {
    const result = await logOutAction();
    signOut();
    if (result.success) {
      router.push('/login');
    } else {
      toast.error(result.message);
    }
  }
  return (
      <Button onClick={handleLogout}>Đăng xuất</Button>
  )
}
