import { Container, Typography, Button, Box, Card, CardContent, CircularProgress, Stack } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { getJobs } from '../../services/jobService';
import { getApplicationsByJob } from '../../services/applicationService';
import { getUsers } from '../../services/authService';
import ApplicantTable from '../../components/ApplicantTable';
import Navbar from '../../components/Navbar';

const ApplicantsPage = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();

  const { data: jobs = [], isLoading: jobsLoading } = useQuery({
    queryKey: ['jobs'],
    queryFn: getJobs,
  });

  const { data: applications = [], isLoading: applicationsLoading } = useQuery({
    queryKey: ['applications', jobId],
    queryFn: () => getApplicationsByJob(jobId!),
    enabled: !!jobId,
  });

  const { data: users = [], isLoading: usersLoading } = useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
  });

  const job = jobs.find((j) => String(j.id) === jobId);

  const handleBack = () => {
    navigate('/admin');
  };

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={handleBack}
          variant="outlined"
          sx={{ mb: 3 }}
        >
          Back to Dashboard
        </Button>

      {jobsLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
          <CircularProgress />
        </Box>
      ) : job ? (
        <Stack spacing={3}>
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h4" component="h1" gutterBottom>
                {job.title}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                {job.description}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Days Remaining: {job.daysRemaining}
                {job.daysRemaining === 0 && ' (Expired)'}
              </Typography>
            </CardContent>
          </Card>

          <Box>
            <Typography variant="h5" gutterBottom>
              Applicants
            </Typography>

            <ApplicantTable
              applications={applications}
              users={users}
              loading={applicationsLoading || usersLoading}
            />
          </Box>
        </Stack>
      ) : (
        <Typography variant="body1" color="error">
          Job not found
        </Typography>
      )}
      </Container>
    </>
  );
};

export default ApplicantsPage;
