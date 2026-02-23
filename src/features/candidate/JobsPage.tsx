import { Container, Typography, CircularProgress, Box, Snackbar, Alert, Stack } from '@mui/material';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { useState } from 'react';
import { getJobs } from '../../services/jobService';
import { getApplications, createApplication } from '../../services/applicationService';
import JobCard from '../../components/JobCard';
import Navbar from '../../components/Navbar';
import type { RootState } from '../../store';


const JobsPage = () => {
  const currentUser = useSelector((state: RootState) => state.auth.user);
  const queryClient = useQueryClient();

  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error';
  }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const { data: jobs, isLoading: jobsLoading } = useQuery({
    queryKey: ['jobs'],
    queryFn: getJobs,
  });

  const { data: applications, isLoading: applicationsLoading } = useQuery({
    queryKey: ['applications'],
    queryFn: getApplications,
  });

  const applyMutation = useMutation({
    mutationFn: createApplication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      setSnackbar({
        open: true,
        message: 'Application submitted successfully!',
        severity: 'success',
      });
    },
    onError: (error: any) => {
      setSnackbar({
        open: true,
        message: error.message || 'Failed to submit application',
        severity: 'error',
      });
    },
  });

  const isLoading = jobsLoading || applicationsLoading;

  const hasAppliedToJob = (jobId: string | number): boolean => {
    if (!currentUser || !applications) return false;
    return applications.some(
      (app) =>
        String(app.jobId) === String(jobId) && String(app.candidateId) === String(currentUser.id)
    );
  };
  const hasAppliedToAnyJob = (): boolean => {
    if (!currentUser || !applications) return false;
    return applications.some(
      (app) => String(app.candidateId) === String(currentUser.id)
    );
  };

  const handleApply = (jobId: string | number) => {
    if (!currentUser) return;

    if (hasAppliedToAnyJob()) {
      setSnackbar({
        open: true,
        message: 'You have already applied to another job',
        severity: 'error',
      });
      return;
    }

    applyMutation.mutate({
      jobId,
      candidateId: currentUser.id,
      appliedDate: new Date().toISOString(),
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Available Jobs
        </Typography>

      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : jobs && jobs.length === 0 ? (
        <Box 
          sx={{ 
            mt: 4, 
            p: 4, 
            textAlign: 'center',
            bgcolor: 'background.paper',
            borderRadius: 1,
            border: '1px dashed',
            borderColor: 'divider'
          }}
        >
          <Typography variant="body1" color="text.secondary">
            No jobs available at the moment. Check back later!
          </Typography>
        </Box>
      ) : (
        <Stack spacing={2} sx={{ mt: 3 }}>
          {jobs?.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isCandidate={true}
              hasApplied={hasAppliedToJob(job.id)}
              hasAlreadyAppliedToAnyJob={hasAppliedToAnyJob()}
              onApply={handleApply}
            />
          ))}
        </Stack>
      )}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
      </Container>
    </>
  );
};

export default JobsPage;
