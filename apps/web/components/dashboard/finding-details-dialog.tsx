'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import type { FindingRow } from '@/lib/dashboard/types';
import { formatDashboardDate } from '@/lib/dashboard/format';
import styles from './dashboard.module.css';

export function FindingDetailsDialog({
  finding,
  onClose,
}: {
  finding: FindingRow | null;
  onClose: () => void;
}) {
  return (
    <Dialog
      open={!!finding}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className={`dark ${styles.findingDialog}`}>
        <DialogHeader>
          <DialogTitle>{finding?.title ?? 'Finding details'}</DialogTitle>
          <DialogDescription>
            Demo finding details. No live assessment or remediation action is performed.
          </DialogDescription>
        </DialogHeader>
        {finding && (
          <dl className={styles.findingDetails}>
            {[
              ['Finding ID', finding.id],
              ['Severity', finding.severity],
              ['Affected agent', finding.agentName],
              ['OWASP category', `${finding.categoryId} · ${finding.categoryName}`],
              ['Detected', formatDashboardDate(finding.detectedAt, true)],
              ['Status', finding.status.replace('_', ' ')],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </DialogContent>
    </Dialog>
  );
}
