import { useHistory } from 'react-router-dom';
import { PaymentMethod } from './types';
import { SelectableList } from '@missionlane/react-shared-ui-library';
import React, { useState } from 'react';
import { List, ListItem } from '@missionlane/compass-ui';
import { useFlags } from 'launchdarkly-react-client-sdk';

type PaymentMethodOptionProps = {
  method: PaymentMethod;
  onClick: () => void;
  middleElement: boolean;
};

const PaymentMethodOption: React.FC<PaymentMethodOptionProps> = ({
  method,
  onClick,
  middleElement,
}) => (
  <div onClick={onClick} className="flex flex-column">
    <div className="flex pa2 justify-between pointer">
      <div className="flex">
        <div className="pl2 pr3 pv4 ink-light">{method.icon}</div>
        <div className="self-center">
          <strong className="f4 fw6">{method.title}</strong>
          <p className="f4">{method.blurb}</p>
        </div>
      </div>
      <div className="ph3 pv4">
        <i className="far fa-chevron-right blue" />
      </div>
    </div>
    {middleElement && (
      <div className="bb b--ink-20 w-90 self-center flex mv0"></div>
    )}
  </div>
);

type PaymentMethodOptionsProps = {
  availableMethods: PaymentMethod[];
};

const isMiddleElement = (totalMethods: number, idx: number) =>
  totalMethods > 1 && idx >= 0 && idx < totalMethods - 1;

const PaymentMethodOptions: React.FC<PaymentMethodOptionsProps> = ({
  availableMethods,
}) => {
  const history = useHistory();
  const [selected, setSelected] = useState('');
  const { showMakePaymentV2 } = useFlags();

  const onMethodSelect = (id: string) => {
    setSelected(id);
    const method = availableMethods.find((it) => it.name === id)!;
    history.push(method.url);
  };

  return (
    <div className="mw7">
      {showMakePaymentV2 ? (
        <List
          variant="selectable"
          onChange={onMethodSelect}
          selected={selected}
        >
          {availableMethods.map((method) => (
            <ListItem
              key={method.name}
              id={method.name}
              label={method.title}
              description={method.blurb}
              iconProps={{
                icon: method.iconName,
                iconColor: 'blue',
                rightIcon: 'forward',
                rightIconColor: 'blue',
              }}
            />
          ))}
        </List>
      ) : (
        <SelectableList>
          {availableMethods.map((method, i) => (
            <PaymentMethodOption
              method={method}
              onClick={() => history.push(method.url)}
              key={method.name}
              middleElement={isMiddleElement(availableMethods.length, i)}
            />
          ))}
        </SelectableList>
      )}
    </div>
  );
};

export default PaymentMethodOptions;
