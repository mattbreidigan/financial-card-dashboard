import { DashLink, RightArrowIcon } from '@missionlane/react-shared-ui-library';

interface ModalLinkProps {
  onClick: () => void;
  children: React.ReactNode;
}

const ModalLink = ({ onClick, children }: ModalLinkProps) => (
  <DashLink
    role="button"
    onClick={onClick}
    className="pointer ml1 di mt1 mt0-ns green sans-serif fw5"
  >
    {children}
    <RightArrowIcon small className="v-mid pl1 green" />
  </DashLink>
);

type BannerContentProps = Pick<ModalLinkProps, 'onClick'>;

const CardMailedContent = ({ onClick }: BannerContentProps) => (
  <div>
    <ModalLink onClick={onClick}>Activate your new card</ModalLink>
  </div>
);

const CardDelayedContent = ({ onClick }: BannerContentProps) => (
  <div>
    <ModalLink onClick={onClick}>Activate your new card</ModalLink>
  </div>
);

const CardReturnedContent = ({ onClick }: BannerContentProps) => (
  <div>
    <ModalLink onClick={onClick}>We couldn't deliver your card</ModalLink>
  </div>
);

export { CardMailedContent, CardDelayedContent, CardReturnedContent };
