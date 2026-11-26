'use client';
import { useState } from 'react';
import { Copy, EllipsisVertical, Eye } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import type { FindingRow } from '@/lib/dashboard/types';
import { formatDashboardDate } from '@/lib/dashboard/format';
import { DashboardCard, DashboardViewLink } from './dashboard-card';
import { DashboardChartEmpty } from './dashboard-states';
import { FindingDetailsDialog } from './finding-details-dialog';
import styles from './dashboard.module.css';

const statusLabel = { open: 'Open', in_progress: 'In progress', resolved: 'Resolved' };
export function RecentFindingsTable({ findings }: { findings: FindingRow[] }) {
  const [selected, setSelected] = useState<FindingRow | null>(null);
  async function copy(id: string) {
    try {
      await navigator.clipboard.writeText(id);
      toast.success('Finding ID copied');
    } catch {
      toast.error('Unable to copy. Open the finding details to read its ID.');
    }
  }
  return (
    <>
      <DashboardCard
        title="Recent Findings"
        id="recent-findings"
        className={styles.findingsCard}
        action={<DashboardViewLink href="/dashboard/findings" />}
      >
        {findings.length ? (
          <Table className={styles.findingsTable}>
            <TableCaption className="sr-only">
              Recent findings from the selected demo period
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Severity</TableHead>
                <TableHead>Title</TableHead>
                <TableHead className={styles.optionalColumn}>Affected agent</TableHead>
                <TableHead className={styles.optionalColumn}>OWASP</TableHead>
                <TableHead className={styles.optionalColumn}>Detected</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {findings.map((finding) => (
                <TableRow key={finding.id} id={`finding-${finding.id}`}>
                  <TableCell>
                    <Badge className={styles.severityBadge} data-severity={finding.severity}>
                      {finding.severity}
                    </Badge>
                  </TableCell>
                  <TableCell className={styles.findingTitle}>
                    <button type="button" onClick={() => setSelected(finding)}>
                      {finding.title}
                    </button>
                  </TableCell>
                  <TableCell className={styles.optionalColumn}>{finding.agentName}</TableCell>
                  <TableCell className={styles.optionalColumn}>
                    <abbr title={finding.categoryName}>{finding.categoryId}</abbr>
                  </TableCell>
                  <TableCell className={styles.optionalColumn}>
                    <time dateTime={finding.detectedAt}>
                      {formatDashboardDate(finding.detectedAt)}
                    </time>
                  </TableCell>
                  <TableCell>
                    <span className={styles.findingStatus} data-status={finding.status}>
                      {statusLabel[finding.status]}
                    </span>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button
                            variant="ghost"
                            className={styles.rowAction}
                            aria-label={`Actions for ${finding.id}`}
                          />
                        }
                      >
                        <EllipsisVertical size={15} aria-hidden />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className={`dark ${styles.menuPopup}`}>
                        <DropdownMenuItem onClick={() => setSelected(finding)}>
                          <Eye size={15} aria-hidden />
                          View finding
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => void copy(finding.id)}>
                          <Copy size={15} aria-hidden />
                          Copy finding ID
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <DashboardChartEmpty message="No findings in this period." />
        )}
      </DashboardCard>
      <FindingDetailsDialog finding={selected} onClose={() => setSelected(null)} />
    </>
  );
}
