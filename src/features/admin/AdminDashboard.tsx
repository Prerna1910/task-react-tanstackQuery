import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Snackbar,
  Alert,
  CircularProgress,
  Stack,
  Divider,
} from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { getJobs } from '../../services/jobService';
import { getApplications } from '../../services/applicationService';
import JobCard from '../../components/JobCard';
import JobCreationForm from '../../components/JobCreationForm';
import Navbar from '../../components/Navbar';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error';
  }>({
    open: false,
    message: '',
    severity: 'success',
  });


  const { data: jobs = [], isLoading: jobsLoading } = useQuery({
    queryKey: ['jobs'],
    queryFn: getJobs,
  });

  const { data: applications = [] } = useQuery({
    queryKey: ['applications'],
    queryFn: getApplications,
  });

  const getApplicantCount = (jobId: string | number) => {
    return applications.filter((app) => String(app.jobId) === String(jobId)).length;
  };

  const handleSuccess = (message: string) => {
    setSnackbar({
      open: true,
      message,
      severity: 'success',
    });
  };

  const handleError = (message: string) => {
    setSnackbar({
      open: true,
      message,
      severity: 'error',
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleViewApplicants = (jobId: string | number) => {
    navigate(`/admin/applicants/${jobId}`);
  };

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Admin Dashboard
        </Typography>

        <JobCreationForm onSuccess={handleSuccess} onError={handleError} />

        <Divider sx={{ my: 4 }} />

      {/* Job List Section */}
      <Box>
        <Typography variant="h5" gutterBottom>
          All Jobs
        </Typography>
        {jobsLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <CircularProgress />
          </Box>
        ) : jobs.length === 0 ? (
          <Box 
            sx={{ 
              mt: 3, 
              p: 4, 
              textAlign: 'center',
              bgcolor: 'background.paper',
              borderRadius: 1,
              border: '1px dashed',
              borderColor: 'divider'
            }}
          >
            <Typography variant="body1" color="text.secondary">
              No jobs posted yet. Create your first job above!
            </Typography>
          </Box>
        ) : (
          <Stack spacing={2} sx={{ mt: 2 }}>
            {jobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isCandidate={false}
                applicantCount={getApplicantCount(job.id)}
                onViewApplicants={handleViewApplicants}
              />
            ))}
          </Stack>
        )}
      </Box>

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

export default AdminDashboard;
