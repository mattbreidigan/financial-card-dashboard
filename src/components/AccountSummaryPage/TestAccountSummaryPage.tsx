import PageWrapper from 'components/App/PageWrapper';
import ClipExperienceCard from 'components/ClipExperience/ClipExperienceCard';
import React from 'react';
import { Scaffolding } from './Dashboard/OnboardingDashboards';

export default function TestAccountSummaryPage() {
  return (
    <PageWrapper>
      <Scaffolding leftColumn={<></>} rightColumn={<ClipExperienceCard />} />
    </PageWrapper>
  );
}
