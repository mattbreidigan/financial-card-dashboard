import { useEffect } from 'react';
import { gql, useQuery } from '@apollo/client';
import {
  Button,
  Kard,
  KardFooter,
  KardBody,
  MasonryPanel,
} from '@missionlane/react-shared-ui-library';
import { TrackService } from 'services';

import incomeAndMortgageCircle from 'assets/incomeAndMortgageCircle.svg';
import incomeAndMortgageRectangle from 'assets/incomeAndMortgageRectangle.svg';

import KardHeading from 'components/Kard/KardHeading';
import KardCopy from 'components/Kard/KardCopy';
import TrackingLink from 'components/General/__deprecated__/TrackingLinkV5';

const UPDATE_INCOME_KARD_QUERY = gql`
  query UpdateIncomeKardQuery {
    customer {
      id
      financialInfo {
        shouldGetCLIPTout
      }
    }
  }
`;

const UpdateIncomeKard = () => {
  const { data, loading, error } = useQuery(UPDATE_INCOME_KARD_QUERY);

  useEffect(() => {
    TrackService.page('Tout Income');
  }, []);

  if (loading) {
    return null;
  }

  if (error) {
    return null;
  }

  if (!data?.customer?.financialInfo.shouldGetCLIPTout) {
    return null;
  }

  return (
    <MasonryPanel className="w-100-l">
      <Kard>
        <div className="dg-l gg4 cols-12-l cols-1 mb2">
          <div className="col-span-4-l flex-l items-center justify-center">
            <img
              src={incomeAndMortgageCircle}
              className="dn db-l"
              alt="Income And Mortgage Illustration"
            />
            <img
              src={incomeAndMortgageRectangle}
              className="db dn-l w-100"
              alt="Income And Mortgage Illustration"
            />
          </div>
          <div className="col-span-8-l">
            <KardBody>
              <KardHeading>
                <p className="f4 fw7 ink mv0">
                  You could qualify for a credit line increase
                </p>
              </KardHeading>
              <KardCopy>
                <p>
                  To evaluate you for a line increase, we&#39;ll need updated
                  income and mortgage or rent information. It&#39;ll just take a
                  minute.
                </p>
              </KardCopy>
            </KardBody>
            <KardFooter>
              <TrackingLink trackingName="Update Income" to="/update-income">
                <Button>Update My Information</Button>
              </TrackingLink>
            </KardFooter>
          </div>
        </div>
      </Kard>
    </MasonryPanel>
  );
};

export default UpdateIncomeKard;
