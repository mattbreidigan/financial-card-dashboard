import { gql, useLazyQuery } from '@apollo/client';
import AddAccountBanner, {
  AddAccountBannerStatuses,
} from 'components/BankAccount/AddBankAccount/AddAccountBanner';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { useEffect, useRef, useState } from 'react';
import PlaidLinkClipCfu from './PlaidLink/PlaidClipCfu';
import { Link, LoadingIndicator } from '@missionlane/compass-ui';
import { KardBody } from '@missionlane/react-shared-ui-library';
import { Kard } from '@missionlane/react-shared-ui-library';
import { useAccount } from 'components/Auth/AccountContext';
import CFUContent from './CFUContent/CFUContent';
import CFUHeader from './CFUHeader/CFUHeader';
import {
  GetCashFlowUnderwritingProgressQuery,
  GetCashFlowUnderwritingProgressQueryVariables,
} from './types/GetCashFlowUnderwritingProgressQuery';
import { DefaultError } from 'components/ErrorBoundary/DefaultError';
import PlaidFAQModal from './Plaid/PlaidFAQModal';
import './index.css';
import classNames from 'classnames';
import { TrackService } from 'services';
import {
  ButtonClickedEvent,
  FeatureRenderedEvent,
  FeatureViewedEvent,
} from 'services/TrackService/models/events';
import { useVisibilityObserver } from 'utils/hooks/useVisibilityObserver';
import { CFU_FEATURE_NAME } from 'utils/constants';
export enum CFUStatus {
  INITIAL = 'INITIAL',
  IN_PROGRESS = 'IN_PROGRESS',
  APPROVED = 'APPROVED',
  DECLINED = 'DECLINED',
}

export const GET_CASH_FLOW_UNDERWRITING_PROGRESS = gql`
  query GetCashFlowUnderwritingProgressQuery($accountId: String!) {
    cashFlowUnderwritingProgress(accountId: $accountId) {
      eligible
      evaluationStatus
      offerExpirationDate
      lineIncreaseAmount
      nextEvaluationDate
    }
  }
`;

interface CashFlowUnderwritingExperienceProps {
  className: string;
}

const CashFlowUnderwritingExperience = ({
  className,
}: CashFlowUnderwritingExperienceProps) => {
  const [showModal, setShowModal] = useState(false);
  const { showClipCfuExperience } = useFlags();
  const [bannerStatus, setBannerStatus] = useState<AddAccountBannerStatuses>();
  const [plaidLoading, setPlaidLoading] = useState(true);
  const { accountId } = useAccount();
  const featureHasBeenViewed = useRef(false);
  const featureHasBeenRendered = useRef(false);
  const CFUExperienceRef = useRef<HTMLDivElement>();

  const setCFUExperienceRef = (instance: HTMLDivElement) => {
    CFUExperienceRef.current = instance;
    // Tapping into ref callback here to know when element for feature is rendered.
    handleFeatureTracking(instance);
  };

  const handleFeatureTracking = (featureElement: HTMLDivElement) => {
    if (!featureHasBeenRendered.current) {
      TrackService.track(
        new FeatureRenderedEvent({
          feature_name: CFU_FEATURE_NAME,
          page: 'Home',
          status:
            clipCfuProgressData?.cashFlowUnderwritingProgress
              ?.evaluationStatus || undefined,
        }),
      );
      featureHasBeenRendered.current = true;
      startObservingElement(featureElement);
    }
  };

  const { startObservingElement } = useVisibilityObserver(() => {
    if (!featureHasBeenViewed.current) {
      TrackService.track(
        new FeatureViewedEvent({
          feature_name: CFU_FEATURE_NAME,
          page: 'Home',
          status:
            clipCfuProgressData?.cashFlowUnderwritingProgress
              ?.evaluationStatus || undefined,
        }),
      );
      featureHasBeenViewed.current = true;
    }
  });

  const [getCFUProgress, { data: clipCfuProgressData, loading, error }] =
    useLazyQuery<
      GetCashFlowUnderwritingProgressQuery,
      GetCashFlowUnderwritingProgressQueryVariables
    >(GET_CASH_FLOW_UNDERWRITING_PROGRESS, {
      variables: { accountId },
      fetchPolicy: 'cache-and-network',
      onCompleted: () => {
        plaidLoading && setPlaidLoading(false);
        featureHasBeenRendered.current = false;
        featureHasBeenViewed.current = false;
      },
    });

  useEffect(() => {
    if (showClipCfuExperience) getCFUProgress();
  }, [getCFUProgress]);

  const closeBanner = () => {
    setBannerStatus(undefined);
  };

  const handleRelaunchPlaid = () => {
    CFUExperienceRef?.current?.scrollIntoView();
  };

  const handleSetPlaidLoading = (value: boolean) => {
    setPlaidLoading(value);
  };

  if (loading) {
    return (
      <Kard className={className}>
        <KardBody>
          <LoadingIndicator />
        </KardBody>
      </Kard>
    );
  }

  if (
    !showClipCfuExperience ||
    !clipCfuProgressData?.cashFlowUnderwritingProgress?.eligible
  ) {
    return null;
  }

  const { evaluationStatus, nextEvaluationDate } =
    clipCfuProgressData?.cashFlowUnderwritingProgress;

  if (
    error ||
    !evaluationStatus ||
    !Object.values(CFUStatus).includes(evaluationStatus as CFUStatus) ||
    ((evaluationStatus === CFUStatus.APPROVED ||
      evaluationStatus === CFUStatus.DECLINED) &&
      !nextEvaluationDate)
  ) {
    const errorMessage =
      "We're sorry. Something went wrong. We failed to load your progress information.";
    return (
      <Kard className={className}>
        <KardBody>
          <DefaultError message={errorMessage} />
        </KardBody>
      </Kard>
    );
  }

  return (
    <Kard className={className}>
      <KardBody>
        {bannerStatus === AddAccountBannerStatuses.ERROR && (
          <AddAccountBanner
            bannerStatus={bannerStatus}
            closeBanner={closeBanner}
            setShowPlaidModal={handleRelaunchPlaid}
          />
        )}
        <div className="relative" ref={setCFUExperienceRef}>
          <CFUHeader
            evaluationStatus={evaluationStatus}
            lineIncreaseAmount={
              clipCfuProgressData.cashFlowUnderwritingProgress
                .lineIncreaseAmount
            }
          />
          <CFUContent
            evaluationStatus={evaluationStatus}
            offerExpirationDate={
              clipCfuProgressData.cashFlowUnderwritingProgress
                .offerExpirationDate
            }
            nextEvaluationDate={nextEvaluationDate}
          />
          {evaluationStatus === CFUStatus.INITIAL && (
            <PlaidLinkClipCfu
              getCFUProgress={getCFUProgress}
              setBannerStatus={setBannerStatus}
              setPlaidLoading={handleSetPlaidLoading}
            />
          )}
          {(evaluationStatus === CFUStatus.INITIAL ||
            evaluationStatus === CFUStatus.IN_PROGRESS) && (
            <div
              className={classNames('mt4', {
                tc: evaluationStatus === CFUStatus.INITIAL,
              })}
            >
              <Link
                onPress={() => {
                  TrackService.track(
                    new ButtonClickedEvent({
                      feature_name: CFU_FEATURE_NAME,
                      button_name: 'Open Plaid FAQ',
                      label: "I've got questions about Plaid",
                    }),
                  );
                  setShowModal(true);
                }}
                accessibilityLabel="open frequently asked questions about Plaid modal"
              >
                I've got questions about Plaid
              </Link>
            </div>
          )}
          {plaidLoading && (
            <div className="absolute absolute--fill bg-white flex justify-center">
              <LoadingIndicator />
            </div>
          )}
          <PlaidFAQModal isOpen={showModal} setShowModal={setShowModal} />
        </div>
      </KardBody>
    </Kard>
  );
};

export default CashFlowUnderwritingExperience;
