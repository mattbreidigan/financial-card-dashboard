import { H3 } from '@missionlane/compass-ui';

export type Title = {
  primaryText: string;
  secondaryText?: string;
};

interface TitleBarProps {
  title: Title;
}

const TitleBar = ({ title }: TitleBarProps) => {
  const { primaryText, secondaryText } = title;

  return (
    <div className="mw8 pt3 pt4-l center">
      <H3 color="greenWashed">
        {primaryText}&nbsp;
        <wbr />
        {secondaryText && <span className="white">{secondaryText}</span>}
      </H3>
    </div>
  );
};

export default TitleBar;
