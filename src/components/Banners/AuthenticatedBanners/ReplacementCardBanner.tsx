import { useState } from 'react';
import { IssuanceState, IssuanceType } from 'graphql/globalTypes';
import ReplacementCardModal from 'components/ReplacementCard/Modal';
import {
  CardMailedContent,
  CardDelayedContent,
  CardReturnedContent,
} from './ReplacementCardBannerContent';
import GenericBanner from '../GenericBanner';
import { gql } from '@apollo/client';
import {
  ReplacementCardBannerQuery,
  ReplacementCardBannerQueryVariables,
} from './types/ReplacementCardBannerQuery';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { TrackService } from 'services';

export const REPLACEMENT_CARD_BANNER_QUERY = gql`
  query ReplacementCardBannerQuery($accountId: String!) {
    account(accountId: $accountId) {
      id
      statuses {
        hasAppFraud
      }
      cardDetails {
        last4
        issuanceState
        issuanceType
      }
    }
  }
`;

const getContent = (
  issuanceState: IssuanceState | undefined,
  onClick: () => void,
) => {
  switch (issuanceState) {
    case IssuanceState.PRE_MAILED:
    case IssuanceState.MAILED:
      return <CardMailedContent onClick={onClick} />;
    case IssuanceState.DELAYED:
      return <CardDelayedContent onClick={onClick} />;
    case IssuanceState.RETURNED:
      return <CardReturnedContent onClick={onClick} />;
    default:
      return null;
  }
};

const ReplacementCardBanner = () => {
  const { data } = useAccountIdQuery<
    ReplacementCardBannerQuery,
    ReplacementCardBannerQueryVariables
  >(REPLACEMENT_CARD_BANNER_QUERY);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();

  function openModal() {
    TrackService.click(
      'Account Summary: Activate banner',
      customerAndAccountIds,
    );
    setIsModalOpen(true);
  }
  function closeModal() {
    setIsModalOpen(false);
  }

  const { cardDetails, statuses } = data?.account || {};
  const { issuanceState, issuanceType } = cardDetails || {};
  const content = getContent(issuanceState, openModal);

  if (
    !content ||
    statuses?.hasAppFraud ||
    issuanceType !== IssuanceType.REPLACEMENT
  ) {
    return null;
  }

  return (
    <GenericBanner>
      {content}
      <ReplacementCardModal isOpen={isModalOpen} onClose={closeModal} />
    </GenericBanner>
  );
};

export default ReplacementCardBanner;
