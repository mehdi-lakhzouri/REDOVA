'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bot, FileWarning, LayoutDashboard, Search, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from '@/components/ui/command';
import { dashboardNavigation } from '@/config/dashboard-navigation';
import type { DashboardSearchItem } from '@/lib/dashboard/types';
import styles from './dashboard.module.css';

export function DashboardSearch({ items }: { items: DashboardSearchItem[] }) {
  const [open, setOpen] = useState(false),
    router = useRouter();
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, []);
  const select = (href: string) => {
    setOpen(false);
    router.push(href);
  };
  return (
    <>
      <Button
        variant="outline"
        className={styles.searchTrigger}
        aria-label="Search workspace"
        aria-keyshortcuts="Control+K Meta+K"
        onClick={() => setOpen(true)}
      >
        <Search size={16} aria-hidden />
        <span>Search agents, assessments, findings...</span>
        <kbd aria-hidden>⌘ K</kbd>
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className={`dark ${styles.searchDialog}`}>
          <DialogHeader className="sr-only">
            <DialogTitle>Search workspace</DialogTitle>
            <DialogDescription>
              Navigate REDOVA or search the clearly marked demo dataset.
            </DialogDescription>
          </DialogHeader>
          <Command>
            <CommandInput placeholder="Search agents, assessments, findings..." autoFocus />
            <CommandList>
              <CommandEmpty>No matching results.</CommandEmpty>
              <CommandGroup heading="Navigation">
                {dashboardNavigation.map((item) => {
                  const Icon = item.icon ?? LayoutDashboard;
                  return (
                    <CommandItem
                      key={item.id}
                      value={`navigate ${item.label}`}
                      onSelect={() => select(item.href)}
                    >
                      <Icon aria-hidden />
                      <span>{item.label}</span>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
              {(['Agent', 'Assessment', 'Finding'] as const).map((type) => (
                <CommandGroup key={type} heading={`${type}s · demo data`}>
                  {items
                    .filter((item) => item.type === type)
                    .map((item) => {
                      const Icon =
                        type === 'Agent' ? Bot : type === 'Finding' ? FileWarning : ShieldCheck;
                      return (
                        <CommandItem
                          key={item.id}
                          value={`${item.title} ${item.description} ${item.id}`}
                          onSelect={() => select(item.href)}
                        >
                          <Icon aria-hidden />
                          <span>
                            <strong>{item.title}</strong>
                            <small>{item.description}</small>
                          </span>
                        </CommandItem>
                      );
                    })}
                </CommandGroup>
              ))}
            </CommandList>
          </Command>
          <p className={styles.searchFootnote}>
            Demo records · Enter to open section · Esc to close
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}
