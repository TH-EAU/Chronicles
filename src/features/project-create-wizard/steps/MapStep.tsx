import { Group, NumberInput, Select, Stack, Text, TextInput } from '@mantine/core';
import { Dropzone, IMAGE_MIME_TYPE } from '@mantine/dropzone';
import type { UseFormReturnType } from '@mantine/form';
import { IconPhoto, IconUpload, IconX } from '@tabler/icons-react';
import { useObjectUrl } from '../../../shared/hooks/useObjectUrl';
import { MapPanZoomPreview } from '../../../shared/components/MapPanZoomPreview';
import type { CreateProjectFormValues } from '../types';

const GRID_UNIT_OPTIONS = [
  { value: 'm', label: 'Meters' },
  { value: 'km', label: 'Kilometers' },
  { value: 'mi', label: 'Miles' },
  { value: 'custom', label: 'Custom' },
];

interface MapStepProps {
  form: UseFormReturnType<CreateProjectFormValues>;
}

export function MapStep({ form }: MapStepProps) {
  const imageUrl = useObjectUrl(form.values.mapImageFile ?? undefined);

  function handleDrop(files: File[]) {
    const file = files[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      form.setFieldValue('mapImageFile', file);
      form.setFieldValue('mapImageWidth', img.naturalWidth);
      form.setFieldValue('mapImageHeight', img.naturalHeight);
      if (!form.values.mapName) {
        form.setFieldValue('mapName', file.name.replace(/\.[^/.]+$/, ''));
      }
      URL.revokeObjectURL(objectUrl);
    };
    img.src = objectUrl;
  }

  const unitLabel =
    form.values.gridUnit === 'custom' ? form.values.gridUnitLabel || 'units' : form.values.gridUnit;

  return (
    <Stack gap="md">
      <Dropzone onDrop={handleDrop} accept={IMAGE_MIME_TYPE} maxFiles={1}>
        <Group justify="center" gap="xl" mih={120} style={{ pointerEvents: 'none' }}>
          <Dropzone.Accept>
            <IconUpload size={32} />
          </Dropzone.Accept>
          <Dropzone.Reject>
            <IconX size={32} />
          </Dropzone.Reject>
          <Dropzone.Idle>
            <IconPhoto size={32} />
          </Dropzone.Idle>
          <Text size="sm" inline>
            {form.values.mapImageFile
              ? form.values.mapImageFile.name
              : 'Drag a map image here, or click to select'}
          </Text>
        </Group>
      </Dropzone>

      <TextInput label="Map name" placeholder="World map" {...form.getInputProps('mapName')} />

      <Group grow>
        <Select
          label="Grid unit"
          data={GRID_UNIT_OPTIONS}
          allowDeselect={false}
          {...form.getInputProps('gridUnit')}
        />
        {form.values.gridUnit === 'custom' && (
          <TextInput
            label="Unit label"
            placeholder="leagues"
            {...form.getInputProps('gridUnitLabel')}
          />
        )}
      </Group>

      <Group grow>
        <NumberInput
          label="Cell size (pixels)"
          min={1}
          {...form.getInputProps('cellSizePixels')}
        />
        <NumberInput
          label={`Cell size (${unitLabel})`}
          min={0.01}
          {...form.getInputProps('cellSizeInUnit')}
        />
      </Group>

      <MapPanZoomPreview
        imageSrc={imageUrl}
        imageWidth={form.values.mapImageWidth}
        imageHeight={form.values.mapImageHeight}
        grid={{ cellSizePixels: form.values.cellSizePixels, unit: form.values.gridUnit }}
        mode="calibration"
        height={280}
      />
    </Stack>
  );
}
