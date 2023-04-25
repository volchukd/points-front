import story1 from './images/storyImg1.jpg';
import story2 from './images/storyImg2.jpg';
import story3 from './images/storyImg3.jpg';
import storyTimer from './images/storyTimerImg.jpg';

export const storiesData: {
    id: string,
    img: string,
    isActive: boolean,
}[] = [
  {
    id: '79FzBZYByEhAt6m5dLd5C',
    img: storyTimer,
    isActive: true,
  },
  {
    id: 'uwRcrVZ6tjydpGJ6WQAgw',
    img: story1,
    isActive: true,
  },
  {
    id: 'tSWMtZCdJLBGw5RJ6HvYy',
    img: story2,
    isActive: true,
  },
  {
    id: 'VJAwYxtUrnpHGDqkQ5hF2',
    img: story3,
    isActive: false,
  },
  {
    id: '953NBmLGWRSXGvZTDSmb5',
    img: story2,
    isActive: false,
  },
];
