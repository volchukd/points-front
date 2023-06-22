import React from 'react';

import classes from './InfoBlock.module.scss';
import { IRresponseInfo } from './InfoBlock.types';
import { RenderComponent } from './components/RenderComponent';


export function InfoBlock({ data }: { data: IRresponseInfo[] }) {
  return (
    <div className={classes.InfoBlock}>
      {data &&
        data?.map((item: IRresponseInfo) => (
          <RenderComponent key={item?.id} {...item} />
        ))}
    </div>
  );
}
