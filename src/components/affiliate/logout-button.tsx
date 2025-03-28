"use client"
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { logOutAction } from '@/actions/auth.action';
import { Button } from '../ui/button';

export default function LogoutButton() {
  const router = useRouter();


  const handleLogout = async () => {
    const result = await logOutAction();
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
