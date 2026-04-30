import { Link, useLocation } from 'react-router-dom';
import { MouseEventHandler } from 'react';
import { H5, Icon } from '@missionlane/compass-ui';

const className = 'link tp-all td-1 pointer flex items-center fw5 f7 mb3';

const PrevIcon = () => (
  <div className="mr3 flex items-center">
    <Icon name="back" color="blue" />
  </div>
);

const LinkText = ({ children }: { children: string }) => (
  <H5 color="blue">{children}</H5>
);

interface LinkToComponentProps {
  to: string | Record<string, any>;
  text: string;
}
const LinkToComponent = ({ to, text }: LinkToComponentProps) => (
  <Link to={to} className={className}>
    <PrevIcon />
    <LinkText>{text}</LinkText>
  </Link>
);

interface DefaultPreviousLinkProps {
  to?: string;
  linkOnClick?: () => void;
  text?: string;
}

interface PreviousLinkPropsWithHandler {
  to?: never;
  linkOnClick: () => void;
  text: string;
}

interface PreviousLinkPropsWithTo {
  to: string;
  linkOnClick?: never;
  text: string;
}

type PreviousLinkProps =
  | DefaultPreviousLinkProps
  | PreviousLinkPropsWithHandler
  | PreviousLinkPropsWithTo;

interface LocationState {
  referrer?: string;
  text?: string;
  prevState?: Record<string, unknown>;
}

const PreviousLink = ({
  linkOnClick,
  text = 'Back to dashboard',
  to,
}: PreviousLinkProps) => {
  const location = useLocation<LocationState>();

  if (typeof linkOnClick === 'function') {
    const onClick: MouseEventHandler<HTMLAnchorElement> = (e) => {
      e.preventDefault();
      linkOnClick();
    };

    return (
      <a onClick={onClick} className={className}>
        <PrevIcon />
        <LinkText>{text}</LinkText>
      </a>
    );
  }

  if (to && text) {
    return <LinkToComponent to={to} text={text} />;
  }

  if (location?.state) {
    const { referrer, text: locationStateText, prevState } = location.state;
    if (referrer && locationStateText) {
      let toLink: string | Record<string, any> = referrer;
      if (prevState) {
        toLink = {
          pathname: referrer,
          state: prevState,
        };
      }
      return <LinkToComponent to={toLink} text={locationStateText} />;
    }
  }

  return <LinkToComponent to="/" text={text} />;
};

export default PreviousLink;
