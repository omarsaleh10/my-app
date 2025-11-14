import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getCountries } from './lib/countries';
import CountriesList from './components/CountriesList';
import Loading from './components/Loading';
import ErrorBoundary from './components/ErrorBoundary';

export const metadata: Metadata = {
  title: 'Countries Explorer | Browse All Countries',
  description: 'Explore countries around the world with detailed information including population, capital, and region.',
};

async function CountriesData() {
  try {
    const countries = await getCountries();
    return <CountriesList countries={countries} />;
  } catch (error) {
    throw error; // Let error boundary handle it
  }
}

export default function Home() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<Loading />}>
        <CountriesData />
      </Suspense>
    </ErrorBoundary>
  );
}
