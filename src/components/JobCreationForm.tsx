import { useState } from 'react';
import {
  Card,
  CardContent,
  TextField,
  Button,
  Box,
  Stack,
  Typography,
} from '@mui/material';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createJob } from '../services/jobService';
import type { JobFormData } from '../types';

interface JobCreationFormProps {
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
}

const JobCreationForm = ({ onSuccess, onError }: JobCreationFormProps) => {
  const [formData, setFormData] = useState<JobFormData>({
    title: '',
    description: '',
    daysRemaining: 0,
  });

  const queryClient = useQueryClient();

  const createJobMutation = useMutation({
    mutationFn: createJob,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      onSuccess('Job created successfully!');
      setFormData({
        title: '',
        description: '',
        daysRemaining: 0,
      });
    },
    onError: (error: Error) => {
      onError(`Failed to create job: ${error.message}`);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form
    if (!formData.title.trim()) {
      onError('Title is required');
      return;
    }

    if (!formData.description.trim()) {
      onError('Description is required');
      return;
    }

    if (formData.daysRemaining <= 0) {
      onError('Days remaining must be a positive number');
      return;
    }
    createJobMutation.mutate({
      title: formData.title,
      description: formData.description,
      daysRemaining: formData.daysRemaining,
    });
  };

  const isFormValid = () => {
    return (
      formData.title.trim() !== '' &&
      formData.description.trim() !== '' &&
      formData.daysRemaining > 0
    );
  };

  return (
    <Card sx={{ mt: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Create New Job
        </Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2} sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label="Job Title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              required
            />
            <TextField
              fullWidth
              label="Job Description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              multiline
              rows={4}
              required
            />
            <TextField
              fullWidth
              label="Days Remaining"
              type="number"
              value={formData.daysRemaining || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  daysRemaining: parseInt(e.target.value) || 0,
                })
              }
              required
              slotProps={{ htmlInput: { min: 1 } }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={createJobMutation.isPending || !isFormValid()}
              >
                {createJobMutation.isPending ? 'Creating...' : 'Create Job'}
              </Button>
            </Box>
          </Stack>
        </Box>
      </CardContent>
    </Card>
  );
};

export default JobCreationForm;
