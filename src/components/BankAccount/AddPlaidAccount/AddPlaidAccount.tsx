import { useCallback, useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import {
  ApolloError,
  gql,
  useLazyQuery,
  useMutation,
  useQuery,
} from '@apollo/client';
import Bugsnag from '@bugsnag/js';
import {
  PlaidLinkError,
  PlaidLinkOnExit,
  PlaidLinkOnExitMetadata,
  PlaidLinkOnSuccess,
  PlaidLinkOnSuccessMetadata,
  usePlaidLink,
} from 'react-plaid-link';
import { SelectableListItem } from '@missionlane/react-shared-ui-library';
import { GetPlaidLinkToken } from './types/GetPlaidLinkToken';
import { Channel } from 'graphql/globalTypes';
import {
  AddPlaidFundingAccountMutation,
  AddPlaidFundingAccountMutationVariables,
} from '../types/AddPlaidFundingAccountMutation';
import {
  GetExchangePublicToken,
  GetExchangePublicTokenVariables,
} from './types/GetExchangePublicToken';
import { ADD_PLAID_FUNDING_ACCOUNT_MUTATION } from '../queries';
import AddAccountBanner, {
  AddAccountBannerStatuses,
} from '../AddBankAccount/AddAccountBanner';
import PlaidModal from 'components/Plaid/PlaidModal/PlaidModal';
import { ACH_FUNDING_ACCOUNTS_QUERY } from 'queries/fundingAccountQueries';

const redirectUri = process.env.REACT_APP_PLAID_OAUTH;

export const GET_PLAID_LINK_TOKEN = gql`
  query GetPlaidLinkToken {
    plaidLinkToken(
      accountFilter: "{depository: ['checking']}"
      products: ["AUTH", "ASSETS"]
      businessProduct: "CreditCard"
      customizationName: "account_validation"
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

export const GET_EXCHANGE_PUBLIC_TOKEN_QUERY = gql`
  query GetExchangePublicToken($accessTokenId: String!, $publicToken: String!) {
    exchangePublicToken(
      accessTokenId: $accessTokenId
      publicToken: $publicToken
    ) {
      accessTokenId
    }
  }
`;

let accessTokenId: string = '';
let externalFundingAccountId: string = '';

const AddPlaidAccount = () => {
  const [bannerStatus, setBannerStatus] = useState<AddAccountBannerStatuses>();
  const [plaidLoading, setPlaidLoading] = useState(false);
  const [showPlaidModal, setShowPlaidModal] = useState(false);
  const history = useHistory();

  const { data: plaidLinkTokenData } =
    useQuery<GetPlaidLinkToken>(GET_PLAID_LINK_TOKEN);

  const onSuccess = useCallback<PlaidLinkOnSuccess>(
    (public_token: string, metadata: PlaidLinkOnSuccessMetadata) => {
      externalFundingAccountId = metadata.accounts[0].id;
      if (
        plaidLinkTokenData?.plaidLinkToken.productRegistration.productAccess[0]
          .accessTokenId
      ) {
        accessTokenId =
          plaidLinkTokenData.plaidLinkToken.productRegistration.productAccess[0]
            .accessTokenId;
        getAccessToken({
          variables: {
            publicToken: public_token,
            accessTokenId,
          },
        });
      } else {
        displayErrorBanner();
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
      setPlaidLoading(false);
      if (error && error.error_code === 'INVALID_LINK_TOKEN') {
        setBannerStatus(AddAccountBannerStatuses.ERROR);
      }
    },
    [],
  );

  const { open: openPlaid } = usePlaidLink({
    token: plaidLinkTokenData?.plaidLinkToken.token || '',
    onSuccess,
    onExit,
  });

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
              accessTokenId,
              channel: Channel.WEB,
            },
          });
        } catch (e: unknown) {
          displayErrorBanner();
          // we already notify bugsnag of ApolloErrors in apolloClient
          if (e instanceof Error && !(e instanceof ApolloError)) {
            Bugsnag.notify(e);
          }
        }
      } else {
        displayErrorBanner();
      }
    },
    onError: () => {
      displayErrorBanner();
    },
  });

  const [addFundingAccount] = useMutation<
    AddPlaidFundingAccountMutation,
    AddPlaidFundingAccountMutationVariables
  >(ADD_PLAID_FUNDING_ACCOUNT_MUTATION, {
    onCompleted: () => {
      setShowPlaidModal(false);
      setBannerStatus(AddAccountBannerStatuses.SUCCESS);
      setTimeout(() => {
        setPlaidLoading(false);
      }, 1000);
    },
    onError: () => {
      displayErrorBanner();
    },
    refetchQueries: [
      { query: ACH_FUNDING_ACCOUNTS_QUERY },
      { query: GET_PLAID_LINK_TOKEN },
    ],
  });

  function closeBanner() {
    setBannerStatus(undefined);
  }

  function displayErrorBanner() {
    setShowPlaidModal(false);
    //Adding a timeout prevents the user from seeing the modal changing from loading to the initial state.
    setTimeout(() => {
      setPlaidLoading(false);
    }, 1000);
    setBannerStatus(AddAccountBannerStatuses.ERROR);
  }

  function launchPlaid() {
    if (plaidLinkTokenData?.plaidLinkToken.token) {
      setPlaidLoading(true);
      openPlaid();
    } else {
      displayErrorBanner();
    }
  }

  function openPlaidModal() {
    setBannerStatus(undefined);
    setShowPlaidModal(true);
  }

  useEffect(() => {
    if (plaidLinkTokenData) {
      sessionStorage.setItem(
        'plaidLinkTokenData',
        JSON.stringify(plaidLinkTokenData),
      );
      sessionStorage.setItem('redirectOAuth', history.location.pathname);
    }
  }, [plaidLinkTokenData]);

  return (
    <div>
      {(bannerStatus === AddAccountBannerStatuses.SUCCESS ||
        bannerStatus === AddAccountBannerStatuses.ERROR) && (
        <AddAccountBanner
          bannerStatus={bannerStatus}
          closeBanner={closeBanner}
          setShowPlaidModal={setShowPlaidModal}
        />
      )}
      <PlaidModal
        isOpen={showPlaidModal}
        loading={plaidLoading}
        setShowPlaidModal={setShowPlaidModal}
        launchPlaid={launchPlaid}
      />
      <SelectableListItem
        id="plaidAddAccount"
        addOption
        onClick={openPlaidModal}
      >
        Add a bank through Plaid (recommended)
      </SelectableListItem>
    </div>
  );
};

export default AddPlaidAccount;
