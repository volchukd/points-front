import { Text, Input, Textarea, Button } from '../components/';
import { InfoTypesEnum } from '../types';

export const useRenderComponents = (type: keyof typeof InfoTypesEnum) => {
  const typeComparison = {
    [InfoTypesEnum.TEXT]: Text,
    [InfoTypesEnum.TEXTAREA]: Textarea,
    [InfoTypesEnum.INPUT]: Input,
    [InfoTypesEnum.PHOTOUPLOAD]: Button,
  };

  return typeComparison[type];
};
