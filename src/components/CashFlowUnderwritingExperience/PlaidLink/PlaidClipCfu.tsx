import { gql, QueryLazyOptions, useMutation, useQuery } from '@apollo/client';
import { useHistory } from 'react-router-dom';
import { useCallback, useEffect } from 'react';
import {
  PlaidLinkError,
  PlaidLinkOnExit,
  PlaidLinkOnSuccess,
  PlaidLinkOnExitMetadata,
  usePlaidLink,
  PlaidLinkOnEvent,
  PlaidLinkStableEvent,
} from 'react-plaid-link';
import {
  CreateCashFlowUnderwritingAssetReportMutation,
  CreateCashFlowUnderwritingAssetReportMutationVariables,
} from './types/CreateCashFlowUnderwritingAssetReportMutation';
import { useAccount } from 'components/Auth/AccountContext';
import { GetCashFlowUnderwritingProgressQueryVariables } from '../types/GetCashFlowUnderwritingProgressQuery';
import Bugsnag from '@bugsnag/js';
import { AddAccountBannerStatuses } from 'components/BankAccount/AddBankAccount/AddAccountBanner';
import { Button } from '@missionlane/compass-ui';
import { GetPlaidLinkTokenClipCFU } from './types/GetPlaidLinkTokenClipCFU';
import { TrackService } from 'services';
import {
  PlaidLinkClosedEvent,
  PlaidLinkCompletedEvent,
  PlaidLinkOpenedEvent,
} from 'services/TrackService/models/events';
import { CFU_FEATURE_NAME } from 'utils/constants';
import removeNil from 'utils/removeNil';

const redirectUri = process.env.REACT_APP_PLAID_OAUTH_CLIP_CFU;

export const GET_PLAID_LINK_TOKEN_CLIP_CFU = gql`
  query GetPlaidLinkTokenClipCFU {
    plaidLinkToken(
      accountFilter: "{depository: ['checking']}"
      products: ["AUTH", "ASSETS"]
      businessProduct: "CreditCard"
      subContext: ["CLIP"]
      customizationName: "cash_flow_underwriting"
      redirectUri: "${redirectUri}"
    ) {
      token
      productRegistration {
        productAccess {
          accessTokenId
        }
      }
    }
  }
`;

export const CREATE_ASSET_REPORT_MUTATION = gql`
  mutation CreateCashFlowUnderwritingAssetReportMutation(
    $accountId: String!
    $publicToken: String!
    $accessTokenId: String
  ) {
    createCashFlowUnderwritingAssetReport(
      accountId: $accountId
      publicToken: $publicToken
      accessTokenId: $accessTokenId
    )
  }
`;

interface PlaidClipCfuProps {
  getCFUProgress: (
    options?:
      | QueryLazyOptions<GetCashFlowUnderwritingProgressQueryVariables>
      | undefined,
  ) => void;
  setBannerStatus: (value: AddAccountBannerStatuses) => void;
  setPlaidLoading: (value: boolean) => void;
}

const PlaidClipCfu = ({
  getCFUProgress,
  setBannerStatus,
  setPlaidLoading,
}: PlaidClipCfuProps) => {
  const history = useHistory();
  const { accountId } = useAccount();

  const { data: plaidLinkTokenData, loading: plaidLinkTokenLoading } =
    useQuery<GetPlaidLinkTokenClipCFU>(GET_PLAID_LINK_TOKEN_CLIP_CFU, {
      onError: () => setBannerStatus(AddAccountBannerStatuses.ERROR),
    });

  const accessTokenId =
    plaidLinkTokenData?.plaidLinkToken.productRegistration.productAccess[0]
      .accessTokenId;

  const onSuccess = useCallback<PlaidLinkOnSuccess>(
    (public_token: string, metadata) => {
      setPlaidLoading(true);
      createAssetReport({
        variables: {
          accountId,
          publicToken: public_token,
          accessTokenId: removeNil(accessTokenId),
        },
      });
      TrackService.track(
        new PlaidLinkCompletedEvent({
          feature_name: CFU_FEATURE_NAME,
          institution: metadata.institution || undefined, // The institution the user selected.
        }),
      );
    },
    [plaidLinkTokenData],
  );

  const onExit = useCallback<PlaidLinkOnExit>(
    (error: PlaidLinkError | null, metadata: PlaidLinkOnExitMetadata) => {
      Bugsnag.leaveBreadcrumb('PlaidOnExit', metadata);
      if (error?.error_code === 'INVALID_LINK_TOKEN') {
        setBannerStatus(AddAccountBannerStatuses.ERROR);
      }
      if (error) {
        Bugsnag.notify({
          name: error.error_code,
          message: error.display_message,
          errorMessage: error.error_message,
        });
      }
      TrackService.track(
        new PlaidLinkClosedEvent({
          feature_name: CFU_FEATURE_NAME,
          error: error?.display_message || error?.error_message, // Either a human readable error message or the error message if unrelated to user action
          status: metadata.status || undefined, // The point at which the user exited the Link flow.
          institution: metadata.institution || undefined, // The institution the user selected.
        }),
      );
    },
    [],
  );

  const onEvent = useCallback<PlaidLinkOnEvent>(
    (eventName: PlaidLinkStableEvent | string, metadata) => {
      Bugsnag.leaveBreadcrumb(eventName, metadata);
    },
    [],
  );

  const { open } = usePlaidLink({
    // If null is passed in, user will receive banner notification when attempting
    // to initiate Plaid button. We are not throwing error immediately because for
    // some time before the page is interactive, the token will be undefined while
    // being fetched.
    token: plaidLinkTokenData?.plaidLinkToken.token || null,
    onSuccess,
    onExit,
    onEvent,
  });

  const launchPlaid = () => {
    //
    if (plaidLinkTokenData?.plaidLinkToken.token) {
      open();
      TrackService.track(
        new PlaidLinkOpenedEvent({
          feature_name: CFU_FEATURE_NAME,
        }),
      );
    } else {
      setBannerStatus(AddAccountBannerStatuses.ERROR);
    }
  };

  useEffect(() => {
    if (plaidLinkTokenData) {
      // for oauth flow
      sessionStorage.setItem(
        'plaidLinkTokenClipCfu',
        JSON.stringify(plaidLinkTokenData),
      );
      sessionStorage.setItem('redirectOAuthClipCfu', history.location.pathname);
      sessionStorage.setItem('accountId', accountId);
    }
  }, [plaidLinkTokenData]);

  const [createAssetReport] = useMutation<
    CreateCashFlowUnderwritingAssetReportMutation,
    CreateCashFlowUnderwritingAssetReportMutationVariables
  >(CREATE_ASSET_REPORT_MUTATION, {
    onCompleted: () => {
      getCFUProgress({ variables: { accountId } });
    },
    onError: () => {
      setPlaidLoading(false);
      setBannerStatus(AddAccountBannerStatuses.ERROR);
    },
  });

  return (
    <div className="cfu-plaid-button-container">
      <Button
        variant="outlined"
        text="Connect with Plaid"
        onPress={launchPlaid}
        loading={plaidLinkTokenLoading}
      />
    </div>
  );
};

export default PlaidClipCfu;
