import imgSrcPath from 'assets/underConstruction.svg';
import { Button, P1 } from '@missionlane/compass-ui';
import { useHistory } from 'react-router-dom';
import './UnderConstructionCTA.css';

export default function UnderConstructionCTA() {
  const history = useHistory();

  return (
    <div className="under_construction center pa6">
      <img className="center db" src={imgSrcPath} />
      <div className="message">
        <P1>
          Sorry, we're having some tech trouble and our team is looking into it.
          Check back in a bit.
        </P1>
      </div>
      <Button onPress={() => history.push('/')} text="Back To Dashboard" />
    </div>
  );
}
