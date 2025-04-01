import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Home, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useSessionStore } from '@/stores/session-store';
import { useRouter } from 'next/navigation';
import vietnameseOfRole from '@/helpers/vietnameseOfRole';
import toast from 'react-hot-toast';
import { useState } from 'react';
import { logOutAction } from '@/actions/auth.action';

export default function HeaderAvatar() {

  const { user, reset } = useSessionStore()
  const [isLogoutLoading, setIsLogoutLoading] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    setIsLogoutLoading(true);
  
    try {
      toast.loading('Đang đăng xuất...');
  
      const result = await logOutAction();
  
      toast.dismiss();
  
      if (result.success) {
        toast.success('Đăng xuất thành công!');
        reset();
        router.push('/auth/sign-in');
      } else {
        toast.error(result.message || 'Có lỗi xảy ra, vui lòng thử lại!');
      }
    } catch (error) {
      console.log(error)
      toast.dismiss();
      toast.error('Lỗi hệ thống, vui lòng thử lại!');
    } finally {
      setIsLogoutLoading(false);
    }
  };

  const initials = user?.name
    .split(' ')
    .map(name => name[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const role = user?.role

  const profileLink = role === "collaborator" ? '/affiliate/profile' : "";
  const dashboardLink = role === "collaborator" ? '/affiliate/dashboard' 
    : role === "admin"  || role === "staff" ? "/admin/dashboard" : "/";

  return (
    <>
      {user &&
        < DropdownMenu >
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="rounded-full h-8 w-8 p-0 hover:bg-gray-100">
              <Avatar className="h-8 w-8 border">
                <AvatarFallback className="bg-blue-100 text-blue-600 text-xs">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <div className="flex items-center gap-3 p-3">
              <Avatar className="h-10 w-10 border">
                <AvatarFallback className="bg-blue-100 text-blue-600">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col space-y-1 leading-none">
                <p className="font-medium text-sm">{user?.name}</p>
                <p className="w-[200px] truncate text-xs text-muted-foreground">
                  {vietnameseOfRole(user?.role)}
                </p>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push('/')} className="py-2">
              <Home className="mr-2 h-4 w-4" />
              <span>Trang chủ</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push(dashboardLink)} className="py-2">
              <LayoutDashboard className="mr-2 h-4 w-4" />
              <span>Dashboard</span>
            </DropdownMenuItem>
            { profileLink &&
            <DropdownMenuItem onClick={() => router.push(profileLink)} className="py-2">
              <User className="mr-2 h-4 w-4" />
              <span>Hồ sơ cá nhân</span>
            </DropdownMenuItem>
            }
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled={isLogoutLoading} onClick={() => handleLogout()} className="py-2 text-red-500 focus:text-red-500">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Đăng xuất</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu >
      }</>)
}
