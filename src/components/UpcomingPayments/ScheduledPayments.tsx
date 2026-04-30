import { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { formatCents } from '@missionlane/js-utils';
import canCancelPayment from 'utils/treatments/canCancelPayment';
import { ActivityState } from 'graphql/globalTypes';
import { UpcomingPaymentsQuery_account_upcomingPayments } from 'components/MakePayment/types/UpcomingPaymentsQuery';
import {
  BubbleIcon,
  List,
  ListItem,
  P3,
  H4,
  Button,
  B,
  Link,
} from '@missionlane/compass-ui';
import dayjs from 'dayjs';
import { CollapsibleOnMobile } from './CollapsibleOnMobile';
import { ResponsiveKard } from 'components/General/ResponsiveKard/ResponsiveKard';

interface ScheduledPaymentsV2Props {
  upcomingPayments:
    | UpcomingPaymentsQuery_account_upcomingPayments[]
    | undefined;
}

export const ScheduledPaymentsV2 = ({
  upcomingPayments,
}: ScheduledPaymentsV2Props) => {
  const [collapsed, setCollapsed] = useState(true);
  const history = useHistory();

  return (
    <CollapsibleOnMobile
      buttonText={`scheduled payments (${upcomingPayments?.length})`}
    >
      <ResponsiveKard>
        <div className="mb3 db-ns dn">
          <H4>Scheduled Payments</H4>
        </div>
        <List variant="transaction">
          {upcomingPayments?.length ? (
            upcomingPayments?.map((payment) => {
              const isPending = payment.state === ActivityState.PENDING;
              return (
                <ListItem key={payment.id} id={payment.id}>
                  <div className="flex items-center">
                    <div className="pr3">
                      <BubbleIcon
                        name="calendar"
                        iconColor={isPending ? 'grey' : 'green'}
                        bubbleColor={isPending ? 'greyWashed' : 'greenWashed'}
                      />
                    </div>
                    <div className="flex flex-auto justify-between">
                      <div>
                        <P3 color={isPending ? 'ink' : 'green'}>
                          <B>Card Payment</B>
                        </P3>
                        {isPending && <P3 color={'grey'}> (Pending)</P3>}
                        <div className="pt1">
                          <P3 color="grey">
                            {dayjs(payment.date).format('MMM D, YYYY')}
                          </P3>
                        </div>
                      </div>
                      <div className="flex flex-column items-end">
                        <div>
                          <P3 color="ink">
                            {formatCents(payment.amount * -1)}
                          </P3>
                        </div>
                        <div className="pt1">
                          {canCancelPayment(payment) && (
                            <Link
                              style={{ textDecorationLine: 'none' }}
                              onPress={() =>
                                history.push(`../cancel-payment/${payment.id}`)
                              }
                            >
                              <P3 color="blue">
                                <B>Cancel</B>
                              </P3>
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </ListItem>
              );
            })
          ) : (
            <ListItem
              label="None"
              id="none"
              description="You have no scheduled payments"
              colorTheme="inkLight"
              iconProps={{ icon: 'calendar' }}
            />
          )}
        </List>
        {upcomingPayments && upcomingPayments?.length > 0 && (
          <div className="mt3">
            <P3>
              Payments can be canceled up until 11:59 p.m. ET one day before
              scheduled payment date.
            </P3>
          </div>
        )}
      </ResponsiveKard>
    </CollapsibleOnMobile>
  );
};
