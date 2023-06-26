import { IRresponseInfo } from '../InfoBlock.types';
import { useRenderComponents } from '../hooks/useRenderComponents';

export function RenderComponent({ type, value }: IRresponseInfo) {
  const { Component, componentValue } = useRenderComponents(type, value);
  return <Component {...componentValue} />;
}
