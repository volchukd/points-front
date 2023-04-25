import { RenderComponent } from './components/RenderComponent';
import { IRresponseInfo } from './types';

export function InfoBlock({ data }: { data?: IRresponseInfo[] }) {
  return (
    <>{data?.map((item: IRresponseInfo) => <RenderComponent key={item?.id} {...item} />)}</>
  )
}