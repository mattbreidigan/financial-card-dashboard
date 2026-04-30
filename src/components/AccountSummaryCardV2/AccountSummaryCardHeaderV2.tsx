import { H3, H4 } from '@missionlane/compass-ui';
export interface AccountSummaryCardHeaderV2Props {
  cardName: string;
  cardLast4: string | null | undefined;
  headerLevel?: 'H3' | 'H4';
}
const AccountSummaryCardHeaderV2 = ({
  cardName,
  cardLast4,
  headerLevel = 'H3',
}: AccountSummaryCardHeaderV2Props) => {
  const Header = headerLevel === 'H3' ? H3 : H4;

  return (
    <div className="flex flex-row items-center pb3">
      <div className="w-100 flex flex-row">
        <Header>{cardName}</Header>
        {cardLast4 && <Header color="green"> (...{cardLast4})</Header>}
      </div>
    </div>
  );
};

export default AccountSummaryCardHeaderV2;
