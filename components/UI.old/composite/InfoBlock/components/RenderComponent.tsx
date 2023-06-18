import { useRenderComponents } from '../hooks/useRenderComponents';
import { IRresponseInfo } from '../InfoBlock.types';

export function RenderComponent({ type, value }: IRresponseInfo) {
  const { Component, componentValue } = useRenderComponents(type, value);
  return <Component {...componentValue} />;
}
