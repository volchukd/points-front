import React from 'react';

import { InfoBlock } from '../components/InfoBlock';

import { info } from './api/mocks/info';

export default function Info() {
  return (
    <InfoBlock data={info} />
  )
}
