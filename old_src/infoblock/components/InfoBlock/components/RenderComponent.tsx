import { useRenderComponents } from "../hooks/useRenderComponents";
import { IRresponseInfo } from "../types";

export function RenderComponent({ type, value }: IRresponseInfo) {
  const Component = useRenderComponents(type);
  return <Component value={value} />
}
