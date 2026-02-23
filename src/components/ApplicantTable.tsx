import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Typography,
  Box,
} from '@mui/material';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import type { Application, User } from '../types';

interface ApplicantTableProps {
  applications: Application[];
  users: User[];
  loading: boolean;
}

const ApplicantTable = ({ applications, users, loading }: ApplicantTableProps) => {

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        <CircularProgress />
      </Box>
    );
  }

  if (applications.length === 0) {
    return (
      <Box 
        display="flex" 
        flexDirection="column"
        justifyContent="center" 
        alignItems="center" 
        minHeight="200px"
        sx={{
          bgcolor: 'background.paper',
          borderRadius: 1,
          border: '1px dashed',
          borderColor: 'divider',
          p: 4
        }}
      >
        <PeopleOutlineIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
        <Typography variant="body1" color="text.secondary">
          No applicants yet
        </Typography>
      </Box>
    );
  }

  const applicantsWithUserData = applications.map((application) => {
    const user = users.find((u) => String(u.id) === String(application.candidateId));
    return {
      ...application,
      candidateName: user?.name || 'Unknown',
      candidateEmail: user?.email || 'Unknown',
    };
  });

  return (
    <TableContainer component={Paper} elevation={1}>
      <Table>
        <TableHead>
          <TableRow sx={{ bgcolor: 'grey.100' }}>
            <TableCell sx={{ fontWeight: 'bold' }}>Candidate Name</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Email</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Applied Date</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {applicantsWithUserData.map((applicant) => (
            <TableRow 
              key={applicant.id}
              sx={{ 
                '&:hover': { 
                  bgcolor: 'action.hover' 
                } 
              }}
            >
              <TableCell>{applicant.candidateName}</TableCell>
              <TableCell>{applicant.candidateEmail}</TableCell>
              <TableCell>
                {new Date(applicant.appliedDate).toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ApplicantTable;
