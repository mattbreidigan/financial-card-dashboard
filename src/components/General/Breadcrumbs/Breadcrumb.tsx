import { Icon, P3, Spacing } from '@missionlane/compass-ui';
import { BreadcrumbLink } from './BreadcrumbLink';

export interface Breadcrumb {
  text: string;
  link?: string;
}

interface BreadcrumbProps {
  crumb: Breadcrumb;
  isLastCrumb: boolean;
}

export const Breadcrumb = ({ crumb, isLastCrumb }: BreadcrumbProps) => {
  const { link, text } = crumb;

  return (
    <P3 style={itemStyles}>
      {link ? <BreadcrumbLink text={text} link={link} /> : <span>{text}</span>}

      {!isLastCrumb && (
        <span className="ph1">
          <Icon name="forward" color="inkLight" size={12} />
        </span>
      )}
    </P3>
  );
};

const itemStyles = {
  marginVertical: Spacing.xs,
};
