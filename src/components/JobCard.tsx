import { Card, CardContent, Typography, Button, Box, Chip, Stack, Divider, Tooltip } from '@mui/material';
import type { Job } from '../types';

interface JobCardProps {
  job: Job;
  onApply?: (jobId: string | number) => void;
  onViewApplicants?: (jobId: string | number) => void;
  applicantCount?: number;
  hasApplied?: boolean;
  hasAlreadyAppliedToAnyJob?: boolean;
  isCandidate?: boolean;
}

export default function JobCard({
  job,
  onApply,
  onViewApplicants,
  applicantCount,
  hasApplied = false,
  hasAlreadyAppliedToAnyJob = false,
  isCandidate = false,
}: JobCardProps) {
  const isExpired = job.daysRemaining === 0;

  const getTooltipMessage = () => {
    if (hasApplied) return '';
    if (hasAlreadyAppliedToAnyJob) return 'You have already applied to another job';
    if (isExpired) return 'This job has expired and is no longer accepting applications';
    return '';
  };

  const isButtonDisabled = isExpired || hasAlreadyAppliedToAnyJob;

  return (
    <Card variant="outlined" sx={{ mb: 2, elevation: 1 }}>
      <CardContent>
        <Stack spacing={2}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Typography variant="h5" component="h2">
              {job.title}
            </Typography>
            {isExpired && (
              <Chip label="Expired" color="error" size="small" />
            )}
          </Box>

          <Typography variant="body2" color="text.secondary">
            {job.description}
          </Typography>

          <Box>
            <Chip 
              label={`${job.daysRemaining} ${job.daysRemaining === 1 ? 'Day' : 'Days'} Remaining`}
              size="small"
              color={job.daysRemaining === 0 ? 'error' : job.daysRemaining <= 3 ? 'warning' : 'default'}
              variant="outlined"
            />
          </Box>
        </Stack>

        <Divider sx={{ my: 2 }} />

        {isCandidate ? (
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            {hasApplied ? (
              <Chip label="Applied" color="success" />
            ) : (
              <Tooltip 
                title={getTooltipMessage()}
                arrow
              >
                <span>
                  <Button
                    variant="contained"
                    onClick={() => onApply?.(job.id)}
                    disabled={isButtonDisabled}
                  >
                    Apply
                  </Button>
                </span>
              </Tooltip>
            )}
          </Box>
        ) : (
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Applicants: {applicantCount ?? 0}
            </Typography>
            <Button
              variant="outlined"
              onClick={() => onViewApplicants?.(job.id)}
            >
              View Applicants
            </Button>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
