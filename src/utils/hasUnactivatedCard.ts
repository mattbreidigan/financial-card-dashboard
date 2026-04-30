import { IssuanceType } from 'graphql/globalTypes';

export default function hasUnactivatedCard(issuanceType: IssuanceType) {
  return (
    issuanceType === IssuanceType.NEW ||
    issuanceType === IssuanceType.REPLACEMENT
  );
}
