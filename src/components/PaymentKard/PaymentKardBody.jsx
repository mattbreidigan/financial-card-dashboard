import React from 'react';
import PropTypes from 'prop-types';
import { KardBody } from '@missionlane/react-shared-ui-library';
import NoBalanceAlert from '../MakePayment/NoBalanceAlert';
import PaymentsRestrictedAlert from '../MakePayment/PaymentsRestrictedAlert';
import { Button } from '@missionlane/compass-ui';
import { useHistory } from 'react-router-dom';
import { TrackService } from 'services';

class PaymentKardBody extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isAlertOpen: false,
    };

    this.toggleAlert = this.toggleAlert.bind(this);
  }

  toggleAlert() {
    this.setState((prevState) => ({
      isAlertOpen: !prevState.isAlertOpen,
    }));
  }

  renderAlertLink(text) {
    return (
      <div className="flex">
        <Button text={text} onPress={this.toggleAlert}></Button>
      </div>
    );
  }

  renderLink() {
    const {
      currentBalance,
      hasAppFraud,
      isChargedOff,
      isDebitEligible,
      trackingProperties,
    } = this.props;

    const linkText = 'Make Payment';

    if (hasAppFraud) {
      return (
        <div>
          {this.renderAlertLink(linkText)}
          <PaymentsRestrictedAlert
            isOpen={this.state.isAlertOpen}
            onClose={this.toggleAlert}
            isChargedOff={isChargedOff}
          />
        </div>
      );
    }

    if (currentBalance <= 0) {
      return (
        <div>
          {this.renderAlertLink(linkText)}
          <NoBalanceAlert
            isOpen={this.state.isAlertOpen}
            onClose={this.toggleAlert}
            isChargedOff={isChargedOff}
          />
        </div>
      );
    }

    return (
      <MakePaymentButton
        linkText={linkText}
        pathname={
          isDebitEligible ? 'payments/pay' : 'payments/pay/make-ach-payment'
        }
        trackingName="Make Payment"
        trackingProperties={trackingProperties}
      ></MakePaymentButton>
    );
  }

  render() {
    const {
      isChargedOff,
      isPaymentPlanEligible,
      paymentPlanUrl,
      trackingProperties,
    } = this.props;

    if (!isChargedOff) {
      return <KardBody className="pt0">{this.renderLink()}</KardBody>;
    }

    if (isChargedOff && isPaymentPlanEligible) {
      return (
        <KardBody className="pt0">
          <div className="flex">
            <Button
              text={'Payment Plans'}
              onPress={() => {
                TrackService.click('Katabat SSO', trackingProperties);
                window.location = paymentPlanUrl;
              }}
            ></Button>
          </div>
        </KardBody>
      );
    }

    return <div className="pb5" />; // spacer for payment kard header with no payment button
  }
}

const MakePaymentButton = ({
  linkText,
  pathname,
  trackingName,
  trackingProperties,
}) => {
  const history = useHistory();
  return (
    <div className="flex">
      <Button
        text={linkText}
        onPress={() => {
          TrackService.click(trackingName, trackingProperties);
          history.push({ pathname });
        }}
      ></Button>
    </div>
  );
};

PaymentKardBody.propTypes = {
  state: PropTypes.object.isRequired,
};

export default PaymentKardBody;
