'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Building2, ChevronDown, LogOut, Settings } from 'lucide-react';
import { toast } from 'sonner';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { useSession, authClient } from '@/lib/auth-client';
import { useCurrentWorkspace } from '@/components/layout/workspace-context';
import { routes } from '@/config/site';
import styles from './dashboard.module.css';

export function DashboardUserMenu() {
  const { data: session } = useSession(),
    workspace = useCurrentWorkspace(),
    router = useRouter();
  const [busy, setBusy] = useState(false),
    user = session?.user;
  async function signOut() {
    setBusy(true);
    try {
      const { error } = await authClient.signOut();
      if (error) {
        toast.error('Unable to sign out. Please try again.');
        return;
      }
      router.replace(routes.signIn);
    } catch {
      toast.error('Unable to sign out. Please try again.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            className={styles.userTrigger}
            aria-label={`User menu for ${user?.name ?? 'your account'}`}
          />
        }
      >
        <Avatar className={styles.headerAvatar}>
          {user?.image && <AvatarImage src={user.image} alt="" />}
          <AvatarFallback>{(user?.name ?? 'R').charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <span className={styles.userWorkspace}>
          <strong>{workspace?.name ?? 'REDOVA workspace'}</strong>
          <small>Workspace</small>
        </span>
        <ChevronDown size={14} aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className={`dark ${styles.userPopup}`}>
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <strong className={styles.menuIdentity}>{user?.name ?? 'Your account'}</strong>
            <span className={styles.menuEmail}>{user?.email}</span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem render={<Link href="/dashboard/settings" />}>
            <Settings size={16} aria-hidden />
            Profile settings
          </DropdownMenuItem>
          <DropdownMenuItem
            render={
              <Link
                href={
                  workspace
                    ? `${routes.onboarding}?organization=${encodeURIComponent(workspace.id)}`
                    : routes.onboarding
                }
              />
            }
          >
            <Building2 size={16} aria-hidden />
            Workspace setup
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled={busy} onClick={() => void signOut()}>
          <LogOut size={16} aria-hidden />
          {busy ? 'Signing out…' : 'Sign out'}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
