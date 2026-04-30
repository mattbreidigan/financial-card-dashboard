import { useCallback, useEffect, useState } from 'react';
import {
  PlaidLinkError,
  PlaidLinkOnEvent,
  PlaidLinkOnExit,
  PlaidLinkOnExitMetadata,
  PlaidLinkOnSuccess,
  PlaidLinkOnSuccessMetadata,
  PlaidLinkStableEvent,
  usePlaidLink,
} from 'react-plaid-link';
import { useHistory } from 'react-router-dom';
import { useLazyQuery, ApolloError, useMutation } from '@apollo/client';
import Bugsnag from '@bugsnag/js';
import { GetPlaidLinkToken } from 'components/BankAccount/AddPlaidAccount/types/GetPlaidLinkToken';
import {
  GetExchangePublicToken,
  GetExchangePublicTokenVariables,
} from 'components/BankAccount/AddPlaidAccount/types/GetExchangePublicToken';
import { ADD_PLAID_FUNDING_ACCOUNT_MUTATION } from 'components/BankAccount/queries';
import {
  GET_EXCHANGE_PUBLIC_TOKEN_QUERY,
  GET_PLAID_LINK_TOKEN,
} from 'components/BankAccount/AddPlaidAccount/AddPlaidAccount';
import { Button } from '@missionlane/react-shared-ui-library';
import OAuthError from 'assets/plaidOAuthError.svg';
import PageWrapper from 'components/App/PageWrapper';
import { ACH_FUNDING_ACCOUNTS_QUERY } from 'queries/fundingAccountQueries';
import {
  AddPlaidFundingAccountMutation,
  AddPlaidFundingAccountMutationVariables,
} from 'components/BankAccount/types/AddPlaidFundingAccountMutation';
import { Channel } from 'graphql/globalTypes';
import {
  CreateCashFlowUnderwritingAssetReportMutation,
  CreateCashFlowUnderwritingAssetReportMutationVariables,
} from 'components/CashFlowUnderwritingExperience/PlaidLink/types/CreateCashFlowUnderwritingAssetReportMutation';
import { CREATE_ASSET_REPORT_MUTATION } from 'components/CashFlowUnderwritingExperience/PlaidLink/PlaidClipCfu';
import { TrackService } from 'services';
import {
  PlaidLinkClosedEvent,
  PlaidLinkCompletedEvent,
} from 'services/TrackService/models/events';
import { CFU_FEATURE_NAME } from 'utils/constants';
import removeNil from 'utils/removeNil';
import LoadingSpinner from 'components/General/LoadingSpinner';

let externalFundingAccountId: string = '';

const PlaidOAuth = () => {
  const history = useHistory();
  const isClipCFUFlow = history.location.pathname.includes(
    'plaid-login-clip-oauth',
  );
  const accountId = sessionStorage.getItem('accountId');

  let redirectTo = sessionStorage
    .getItem(isClipCFUFlow ? 'redirectOAuthClipCfu' : 'redirectOAuth')
    ?.toString();
  const [plaidLinkTokenData, setPlaidLinkTokenData] =
    useState<GetPlaidLinkToken>();
  const [displayError, setDisplayError] = useState(false);
  const accessTokenId =
    plaidLinkTokenData?.plaidLinkToken.productRegistration.productAccess[0]
      .accessTokenId;

  const tokenStorageKey = isClipCFUFlow
    ? 'plaidLinkTokenClipCfu'
    : 'plaidLinkTokenData';

  function plaidOAuthError() {
    sessionStorage.removeItem(tokenStorageKey);
    sessionStorage.removeItem('accountId');
    setDisplayError(true);
  }

  useEffect(() => {
    const storedLinkTokenData = sessionStorage.getItem(
      isClipCFUFlow ? 'plaidLinkTokenClipCfu' : 'plaidLinkTokenData',
    );
    if (storedLinkTokenData) {
      setPlaidLinkTokenData(JSON.parse(storedLinkTokenData));
    } else {
      plaidOAuthError();
    }
  }, []);

  const onSuccess = useCallback<PlaidLinkOnSuccess>(
    (public_token: string, metadata: PlaidLinkOnSuccessMetadata) => {
      externalFundingAccountId = metadata.accounts[0].id;
      if (accessTokenId) {
        getAccessToken({
          variables: {
            publicToken: public_token,
            accessTokenId,
          },
        });
      } else {
        plaidOAuthError();
      }
    },
    [plaidLinkTokenData],
  );

  const onSuccessClipCFU = useCallback<PlaidLinkOnSuccess>(
    (public_token: string, metadata) => {
      if (!accountId) {
        plaidOAuthError();
      } else {
        TrackService.track(
          new PlaidLinkCompletedEvent({
            feature_name: CFU_FEATURE_NAME,
            institution: metadata.institution || undefined, // The institution the user selected.
          }),
        );
        createAssetReport({
          variables: {
            accountId,
            publicToken: public_token,
            accessTokenId: removeNil(accessTokenId),
          },
        });
      }
    },
    [plaidLinkTokenData],
  );

  const onExit = useCallback<PlaidLinkOnExit>(
    (error: PlaidLinkError | null, metadata: PlaidLinkOnExitMetadata) => {
      Bugsnag.notify({
        name: 'PlaidOnExit',
        message: JSON.stringify(metadata),
      });
      if (error) {
        plaidOAuthError();
      }
      if (!isClipCFUFlow) return;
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
    (eventName: PlaidLinkStableEvent | string) => {
      if (eventName === PlaidLinkStableEvent.EXIT) {
        plaidOAuthError();
      }
    },
    [],
  );

  const { open: openPlaid, ready } = usePlaidLink({
    token: plaidLinkTokenData?.plaidLinkToken.token || '',
    receivedRedirectUri: `${history.location.pathname}${history.location.search}`,
    onSuccess: isClipCFUFlow ? onSuccessClipCFU : onSuccess,
    onExit,
    onEvent,
  });

  useEffect(() => {
    if (ready) {
      openPlaid();
    }
  }, [ready]);

  const [getAccessToken] = useLazyQuery<
    GetExchangePublicToken,
    GetExchangePublicTokenVariables
  >(GET_EXCHANGE_PUBLIC_TOKEN_QUERY, {
    onCompleted: async (accessTokenData) => {
      if (accessTokenData.exchangePublicToken) {
        try {
          await addFundingAccount({
            variables: {
              externalFundingAccountId,
              accessTokenId: accessTokenId || '',
              channel: Channel.WEB,
            },
          });
        } catch (e: unknown) {
          plaidOAuthError();
          // we already notify bugsnag of ApolloErrors in apolloClient
          if (e instanceof Error && !(e instanceof ApolloError)) {
            Bugsnag.notify(e);
          }
        }
      } else {
        plaidOAuthError();
      }
    },
    onError: plaidOAuthError,
  });

  const [addFundingAccount] = useMutation<
    AddPlaidFundingAccountMutation,
    AddPlaidFundingAccountMutationVariables
  >(ADD_PLAID_FUNDING_ACCOUNT_MUTATION, {
    onCompleted: goBack,
    onError: plaidOAuthError,
    refetchQueries: [
      { query: ACH_FUNDING_ACCOUNTS_QUERY },
      { query: GET_PLAID_LINK_TOKEN },
    ],
  });

  const [createAssetReport] = useMutation<
    CreateCashFlowUnderwritingAssetReportMutation,
    CreateCashFlowUnderwritingAssetReportMutationVariables
  >(CREATE_ASSET_REPORT_MUTATION, {
    onCompleted: () => {
      sessionStorage.removeItem('accountId');
      goBack();
    },
    onError: plaidOAuthError,
  });

  function goBack() {
    redirectTo ? history.replace(redirectTo) : history.goBack();
  }

  return (
    <PageWrapper>
      {!displayError ? (
        <LoadingSpinner />
      ) : (
        <div className="ink pa4 sans-serif h-100 w-100 flex items-center justify-center">
          <div className="w-25-l">
            <img src={OAuthError} alt="" />
          </div>
          <div className="w-25-l">
            <h2 className="mb5 pt3 f2-l">Oops!</h2>
            <p>
              Sorry, Plaid had trouble linking your bank account. Let's take you
              back
            </p>
            <Button className="center w-100 w-auto-ns db mt4" onClick={goBack}>
              Go Back
            </Button>
          </div>
        </div>
      )}
    </PageWrapper>
  );
};

export default PlaidOAuth;
