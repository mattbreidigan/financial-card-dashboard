import { Button } from '@missionlane/compass-ui';
import { useState } from 'react';
import cx from 'classnames';

export const CollapsibleOnMobile = ({
  children,
  buttonText,
}: {
  children: JSX.Element;
  buttonText: string;
}) => {
  const [collapsed, setCollapsed] = useState(true);
  return (
    <div>
      <div className="dn-ns db">
        <div className="flex justify-start">
          <Button
            variant="text"
            size="small"
            icon={{
              name: `${collapsed ? 'chevronDown' : 'chevronUp'}`,
              position: 'leading',
            }}
            onPress={() => setCollapsed(!collapsed)}
            text={`${collapsed ? 'Show' : 'Hide'} ${buttonText}`}
          ></Button>
        </div>
      </div>
      <div className={cx('db-ns', { db: !collapsed }, { dn: collapsed })}>
        {children}
      </div>
    </div>
  );
};
