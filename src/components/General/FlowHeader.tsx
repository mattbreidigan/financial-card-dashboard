import React from 'react';
import { FlowHeader as GenericFlowHeader } from '@missionlane/react-shared-ui-library';
import cx from 'classnames';

interface FlowHeaderProps {
  className?: string;
  headerClass?: string;
  linkComponent?: React.ReactNode;
  header: string;
}

/**
 * @deprecated If you need a page header for a new flow, please use a compass-ui H1 component instead. 
 * In the multicard experience, Breadcrumbs are the preferred pattern over headers with back links.
 */
const FlowHeader = ({
  header,
  linkComponent,
  headerClass,
  className,
}: FlowHeaderProps) => (
  <div className={cx('bg-white', 'flow-header-full-width', className)}>
    <GenericFlowHeader
      className="ph3 ph0-l pb1 mw8 mh2 center"
      headerClass={headerClass}
      header={header}
      linkComponent={linkComponent}
    />
  </div>
);

export default FlowHeader;
