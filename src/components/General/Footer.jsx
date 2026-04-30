import {
  Footer as GenericFooter,
  FooterNav,
  FooterSubnav,
  SocialList,
} from '@missionlane/react-shared-ui-library';
import dayjs from 'dayjs';

const Footer = ({ navLinks, socialLinks }) => (
  <GenericFooter className="bg-pine">
    <div className="mw8 center ph4 ph0-l pv5 pv6-l cf">
      <div className="fl">
        <FooterSubnav navItems={navLinks} />
        <div className="pt4">
          <p className="p4 white monospace">
            &copy; {dayjs().format('YYYY')} Mission Lane LLC.{' '}
            <span className="nowrap">All Rights Reserved.</span>{' '}
            <span className="nowrap">NMLS #1857501</span>
          </p>
        </div>
        <p className="p4 monospace white measure-wide mb5 mt0">
          Mission Lane LLC does business in Arizona under the trade name Mission
          Lane Card Services LLC.
        </p>
      </div>

      <div className="fr tr mt5 mt0-l">
        <FooterNav logoProps={{ width: '100px' }} />
        <SocialList socialItems={socialLinks} className="mt3 mb4" />
      </div>
    </div>
  </GenericFooter>
);

export default Footer;
