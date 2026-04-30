import { H3, H4 } from '@missionlane/compass-ui';
export interface AccountSummaryCardHeaderProps {
  cardName: string;
  cardLast4: string | null | undefined;
  headerLevel?: 'H3' | 'H4';
}

const AccountSummaryCardHeader = ({
  cardName,
  cardLast4,
  headerLevel = 'H3',
}: AccountSummaryCardHeaderProps) => {
  const Header = headerLevel === 'H3' ? H3 : H4;
  return (
    <div className="flex items-center pb3">
      <Header>{cardName}</Header>
      {cardLast4 && <Header color="green"> (...{cardLast4})</Header>}
    </div>
  );
};

export default AccountSummaryCardHeader;
