import React, { useEffect } from 'react';
import { TrackService } from 'services';
import { FallbackComponentProps } from 'components/General/Bugsnag';
import { Title } from 'components/TitleBar/TitleBar';
import PageWrapper from 'components/App/PageWrapper';
import { Button, P1 } from '@missionlane/compass-ui';
import cableGuy from '../../assets/CableGuy.svg';
import { useHistory } from 'react-router-dom';
import { SupportLink } from '../General/SupportLink';

interface Props extends Partial<FallbackComponentProps> {
  className?: string;
  header?: React.ReactNode;
  children?: React.ReactNode;
  onBackButtonPress?: () => void;
}

const GenericFallbackFull = ({ onBackButtonPress }: Props) => {
  const history = useHistory();

  useEffect(() => {
    // Ensures that scroll to top on mobile if the user had scrolled down prior to the
    // error boundary throwing
    document.querySelector('body')?.scrollTo({
      top: 0,
      left: 0,
      behavior: 'auto',
    });
    TrackService.page('Error');
  }, []);

  const onPress = () => {
    history.replace('/');
  };

  return (
    <div className="bg-white pa6-l pa4 mt4-l">
      <div className="flex-l">
        <img src={cableGuy} alt="error" className="db ml-auto mr-auto mb4" />
        <div className="w-45-l">
          <P1>
            We’re having trouble showing you this information. Please try again
            in a bit or <SupportLink>contact us</SupportLink> if you need help
            now.
          </P1>
          <div className="mt5 w-25-l">
            <Button text="Back" onPress={onBackButtonPress || onPress} />
          </div>
        </div>
      </div>
    </div>
  );
};

interface GenericFallbackFullPageProps extends Props {
  pageTitle?: Title;
}

export const GenericFallbackFullPage = (
  props: GenericFallbackFullPageProps,
) => {
  const { pageTitle, ...otherProps } = props;

  return (
    <PageWrapper pageTitle={pageTitle}>
      <GenericFallbackFull {...otherProps} />
    </PageWrapper>
  );
};

export default GenericFallbackFull;
