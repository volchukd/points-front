// 'use client'
import { CountryPage } from '../../../components/OnBoarding/CountryPage/CountryPage';

export default function Country({ params }: { params: { slug: string } }) {
  return <CountryPage params={params} />
}
