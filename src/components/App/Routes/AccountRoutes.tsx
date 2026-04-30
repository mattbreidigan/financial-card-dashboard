import { gql, useQuery } from '@apollo/client';
import AccountDetailsPage from 'components/AccountDetailsPage';
import AccountSummaryPage from 'components/AccountSummaryPage/AccountSummaryPage';
import ActivationFeature from 'components/Activation/ActivationFeature';
import { useAccount } from 'components/Auth/AccountContext';
import AddAutoPayFormRouter from 'components/Autopay/AddAutoPay/AddAutoPayFormRouter';
import CancelAutoPay from 'components/Autopay/CancelAutoPay/CancelAutoPay';
import ManageAutoPay from 'components/Autopay/ManageAutoPay/ManageAutoPay';
import ModifyAutoPayFormRouter from 'components/Autopay/ModifyAutoPay/ModifyAutoPayFormRouter';
import { KatabatExternalRoute } from 'components/ExternalRoutes';
import CancelPayment from 'components/CancelPayment/CancelPayment';
import { LoadingPage } from 'components/General/Loading';
import MakePayment from 'components/MakePayment/MakePayment';
import PayWithCard from 'components/MakePayment/PayWithCard/PayWithCard';
import { ModifyPinFeature } from 'components/ModifyPINPage';
import Pay from 'components/Pay/Pay';
import PaymentsOverview from 'components/PaymentsOverview/PaymentsOverview';
import { Routes, Route, Navigate } from 'react-router-dom-v5-compat';
import {
  AccountRoutesQuery,
  AccountRoutesQueryVariables,
} from './types/AccountRoutesQuery';

const ACCOUNT_ROUTES_QUERY = gql`
  query AccountRoutesQuery($accountId: String!) {
    account(accountId: $accountId) {
      id
      statuses {
        isPaymentPlanEligible
        hasAppFraud
        isBankrupt
        isChargedOff
        isDebitEligible
      }
      balanceInfo {
        currentBalance
      }
    }
  }
`;

export const AccountRoutes = () => {
  const { accountId } = useAccount();

  const { data, loading } = useQuery<
    AccountRoutesQuery,
    AccountRoutesQueryVariables
  >(ACCOUNT_ROUTES_QUERY, {
    errorPolicy: 'all',
    variables: { accountId },
  });
  const { balanceInfo, statuses } = data?.account || {};

  if (loading) {
    return <LoadingPage />;
  }

  const canMakePayment =
    !!balanceInfo?.currentBalance &&
    !statuses?.hasAppFraud &&
    !statuses?.isChargedOff;

  const canScheduleAutopay =
    statuses?.isPaymentPlanEligible === false &&
    statuses?.isBankrupt === false &&
    !statuses?.isChargedOff;

  return (
    <Routes>
      <Route path="summary" element={<AccountSummaryPage />} />

      {/* TODO nest payments routes once fully transitioned to React Router V6 */}
      <Route
        path="payments"
        element={
          <ProtectedRoute blocked={statuses?.hasAppFraud}>
            <PaymentsOverview />
          </ProtectedRoute>
        }
      />
      <Route
        path="payments/pay"
        element={
          <ProtectedRoute
            blocked={!statuses?.isDebitEligible}
            redirectTo="make-ach-payment"
          >
            <Pay />
          </ProtectedRoute>
        }
      />
      <Route
        path="payments/pay/make-ach-payment"
        element={
          <ProtectedRoute blocked={!canMakePayment}>
            <MakePayment isDebitEligible={statuses?.isDebitEligible} />
          </ProtectedRoute>
        }
      />
      <Route
        path="payments/pay/make-card-payment"
        element={
          <ProtectedRoute
            blocked={!statuses?.isDebitEligible}
            redirectTo="../payments/pay/make-ach-payment"
          >
            <PayWithCard />
          </ProtectedRoute>
        }
      />
      <Route path="payments/cancel-payment/:id" element={<CancelPayment />} />
      <Route
        path="payments/add-auto-pay"
        element={
          <ProtectedRoute blocked={!canScheduleAutopay}>
            <AddAutoPayFormRouter />
          </ProtectedRoute>
        }
      />
      <Route
        path="payments/modify-auto-pay"
        element={
          <ProtectedRoute blocked={!canScheduleAutopay}>
            <ModifyAutoPayFormRouter />
          </ProtectedRoute>
        }
      />
      <Route
        path="payments/manage-auto-pay"
        element={
          <ProtectedRoute blocked={!canScheduleAutopay}>
            <ManageAutoPay />
          </ProtectedRoute>
        }
      />
      <Route
        path="payments/cancel-auto-pay"
        element={
          <ProtectedRoute blocked={!canScheduleAutopay}>
            <CancelAutoPay />
          </ProtectedRoute>
        }
      />
      <Route path="modify-pin" element={<ModifyPinFeature />} />
      <Route path="details" element={<AccountDetailsPage />} />
      <Route path="activate" element={<ActivationFeature />} />
      <Route path="katabat" element={<KatabatExternalRoute />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

interface ProtectedRouteProps {
  blocked?: boolean;
  redirectTo?: string;
  children: React.ReactNode;
}
const ProtectedRoute = ({
  blocked = false,
  redirectTo = '/',
  children,
}: ProtectedRouteProps) => {
  if (blocked) {
    return <Navigate to={redirectTo} />;
  } else {
    return <>{children}</>;
  }
};
