import { B, Link } from '@missionlane/compass-ui';
import { useNavigate } from 'react-router-dom-v5-compat';

interface BreadcrumbLinkProps {
  link: string;
  text: string;
}

export const BreadcrumbLink = ({ link, text }: BreadcrumbLinkProps) => {
  const navigate = useNavigate();

  function handleClick() {
    navigate(link);
  }

  return (
    <Link style={{ textDecorationLine: 'none' }} onPress={handleClick}>
      <B>{text}</B>
    </Link>
  );
};
