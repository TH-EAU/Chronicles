import { useState } from 'react';
import { Button, Group, Modal } from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useNavigate } from 'react-router';
import dayjs from 'dayjs';
import { createProjectFormInitialValues, type CreateProjectFormValues } from './types';
import { TimelineStep } from './steps/TimelineStep';
import { MapStep } from './steps/MapStep';
import { useCreateProjectMutation } from '../../data/hooks/useProjects';
import { useCreateMapMutation } from '../../data/hooks/useMaps';
import { SECONDS_PER_PRESET_UNIT } from '../../domain/time/constants';

interface CreateProjectModalProps {
  opened: boolean;
  onClose: () => void;
}

export function CreateProjectModal({ opened, onClose }: CreateProjectModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const navigate = useNavigate();
  const createProject = useCreateProjectMutation();
  const createMap = useCreateMapMutation();

  const form = useForm<CreateProjectFormValues>({
    initialValues: createProjectFormInitialValues,
    validate: {
      name: (value) => (value.trim().length === 0 ? 'Name is required' : null),
    },
  });

  function handleClose() {
    form.reset();
    setStep(1);
    onClose();
  }

  function handleNext() {
    const { hasErrors } = form.validate();
    if (!hasErrors) setStep(2);
  }

  async function handleSubmit() {
    const values = form.values;
    if (!values.mapImageFile) {
      notifications.show({ color: 'red', message: 'Please add a map image.' });
      return;
    }

    const secondsPerUnit =
      values.timeUnit === 'custom'
        ? values.customSecondsPerUnit
        : (SECONDS_PER_PRESET_UNIT[values.timeUnit] ?? 1);

    try {
      const project = await createProject.mutateAsync({
        name: values.name,
        description: values.description || undefined,
        timeConfig: {
          unit: values.timeUnit,
          secondsPerUnit,
          calendar:
            values.isCalendarAnchored && values.calendarStartDate
              ? { startDate: dayjs(values.calendarStartDate).toISOString() }
              : undefined,
        },
      });

      await createMap.mutateAsync({
        projectId: project.id,
        name: values.mapName || project.name,
        imageBlob: values.mapImageFile,
        imageWidth: values.mapImageWidth,
        imageHeight: values.mapImageHeight,
        gridUnit: values.gridUnit,
        gridUnitLabel: values.gridUnit === 'custom' ? values.gridUnitLabel : undefined,
        gridCellSizePixels: values.cellSizePixels,
        gridCellSizeInUnit: values.cellSizeInUnit,
      });

      notifications.show({ color: 'green', message: `Project "${project.name}" created.` });
      handleClose();
      navigate(`/project/${project.id}`);
    } catch {
      notifications.show({
        color: 'red',
        message: 'Failed to create the project. Please try again.',
      });
    }
  }

  const isSubmitting = createProject.isPending || createMap.isPending;

  return (
    <Modal opened={opened} onClose={handleClose} title="New project" size="lg" centered>
      <div style={{ overflow: 'hidden' }}>
        <div
          style={{
            display: 'flex',
            width: '200%',
            transform: step === 1 ? 'translateX(0)' : 'translateX(-50%)',
            transition: 'transform 200ms ease',
          }}
        >
          <div style={{ width: '50%' }}>
            <TimelineStep form={form} />
          </div>
          <div style={{ width: '50%' }}>
            <MapStep form={form} />
          </div>
        </div>
      </div>

      <Group justify="flex-end" mt="lg">
        {step === 2 && (
          <Button variant="default" onClick={() => setStep(1)}>
            Back
          </Button>
        )}
        {step === 1 ? (
          <Button onClick={handleNext}>Next</Button>
        ) : (
          <Button onClick={handleSubmit} loading={isSubmitting}>
            Create project
          </Button>
        )}
      </Group>
    </Modal>
  );
}
