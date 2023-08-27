import { InfoTypesEnum } from '../InfoBlock.types';
import { Textarea, Button, Text } from '../components';
import { Input } from '../components/Input';

export const useRenderComponents = (
  type: keyof typeof InfoTypesEnum,
  value: Record<string, string | number | boolean>,
) => {
  const typeComparison = {
    [InfoTypesEnum.TEXT]: Text,
    [InfoTypesEnum.TEXTAREA]: Textarea,
    // [InfoTypesEnum.INPUT]: Input,
    [InfoTypesEnum.BUTTON]: Button,
    // [InfoTypesEnum.PHOTOUPLOAD]: Input.FileUpload,
  };

  const getValue = {
    [InfoTypesEnum.TEXT]: { value: value?.html },
    [InfoTypesEnum.TEXTAREA]: { value },
    // [InfoTypesEnum.INPUT]: { ...value },
    [InfoTypesEnum.BUTTON]: { value },
    // [InfoTypesEnum.PHOTOUPLOAD]: { value },
  };

  return {
    Component: typeComparison[type],
    componentValue: getValue[type],
  };
};
