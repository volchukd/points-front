import React from 'react';

import { IRresponseInfo } from './InfoBlock.types';
import { RenderComponent } from './components/RenderComponent';

import classes from './InfoBlock.module.scss';

export function InfoBlock({ data }: { data: IRresponseInfo[] }) {
  return (
    <div className={classes.InfoBlock}>
      {/* {data &&
        data?.map((item: IRresponseInfo) => (
          <RenderComponent key={item?.id} {...item} />
        ))} */}
    </div>
  );
}
