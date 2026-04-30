import {
  BubbleIcon,
  H4,
  List,
  ListItem,
  P3,
  Button,
  B,
  Link,
} from '@missionlane/compass-ui';
import {
  MakePaymentQuery_account_autopay,
  MakePaymentQuery_account_statuses,
} from 'components/MakePayment/gql/types/MakePaymentQuery';
import { useHistory } from 'react-router-dom';
import { formatCents } from '@missionlane/js-utils';
import { getOrdinalFromDayOfMonth } from 'utils/getOrdinalDate';
import { useState } from 'react';
import { PaymentType } from 'graphql/globalTypes';
import { CollapsibleOnMobile } from './CollapsibleOnMobile';
import { ResponsiveKard } from 'components/General/ResponsiveKard/ResponsiveKard';

export interface UpcomingAutopayProps {
  autopay?: MakePaymentQuery_account_autopay;
  statuses?: MakePaymentQuery_account_statuses;
}

export const UpcomingAutopay = ({
  autopay,
  statuses,
}: UpcomingAutopayProps) => {
  const history = useHistory();
  const [collapsed, setCollapsed] = useState(true);

  if (statuses) {
    const { isPastDue, isPaymentPlanEligible, isBankrupt, isChargedOff } =
      statuses;
    if (
      isPaymentPlanEligible ||
      isBankrupt ||
      isChargedOff ||
      (isPastDue && !autopay)
    ) {
      return null;
    }
  } else {
    return null;
  }

  const getPaymentAmountLabel = (paymentType: PaymentType, amount: number) => {
    if (paymentType === PaymentType.MONTHLY_MINIMUM) {
      return 'Minimum payment';
    }
    if (paymentType === PaymentType.MONTHLY_STATEMENT_BALANCE) {
      return 'Statement balance';
    }
    return formatCents(amount);
  };

  return (
    <CollapsibleOnMobile buttonText="autopay plan (active)">
      <ResponsiveKard>
        <div className="mb3 db-ns dn">
          <H4>Autopay</H4>
        </div>
        <List variant="transaction">
          {autopay ? (
            <ListItem id="upcoming-autopay">
              <div className="flex items-center">
                <div className="pr3">
                  <BubbleIcon
                    name="autopay"
                    iconColor="green"
                    bubbleColor="greenWashed"
                  />
                </div>
                <div className="flex-auto">
                  <div className="flex justify-between">
                    <P3 color="green" style={{ margin: 0 }}>
                      <B>Active</B>
                    </P3>
                    <P3 color="ink" style={{ margin: 0 }}>
                      {getPaymentAmountLabel(
                        autopay.paymentType,
                        autopay.amount,
                      )}
                    </P3>
                  </div>
                  <div className="pt1 flex justify-between">
                    <P3
                      style={{ margin: 0 }}
                      color="grey"
                    >{`Recurring on the ${getOrdinalFromDayOfMonth(
                      autopay.dayOfMonth,
                    )} of each month`}</P3>
                    <Link
                      style={{ textDecorationLine: 'none' }}
                      onPress={() => history.push('../manage-auto-pay')}
                    >
                      <P3 color="blue">
                        <B>Manage</B>
                      </P3>
                    </Link>
                  </div>
                </div>
              </div>
            </ListItem>
          ) : (
            <ListItem
              label="Not Active"
              description="Pay on time with automatic payments"
              colorTheme="inkLight"
              iconProps={{ icon: 'autopay' }}
            />
          )}
        </List>
        {!autopay && (
          <Button
            variant="outlined"
            text="Set up Autopay"
            onPress={() => history.push(`../manage-auto-pay`)}
          />
        )}
        {autopay && (
          <div className="mt3">
            <P3>
              Payments can be canceled up until 11:59 p.m. ET one day before
              autopay date.
            </P3>
          </div>
        )}
      </ResponsiveKard>
    </CollapsibleOnMobile>
  );
};
