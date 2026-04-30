import { titleCase } from '@missionlane/js-utils';
import { gql, useQuery } from '@apollo/client';

export const ADDRESS_QUERY = gql`
  query AddressQuery {
    customer {
      contactInfo {
        address {
          street1
          street2
          city
          postalCode
          state
        }
      }
    }
  }
`;

const CustomerAddress = () => {
  const { loading, data } = useQuery(ADDRESS_QUERY);
  const { street1, street2, city, state, postalCode } =
    data?.customer?.contactInfo?.address || {};

  if (loading) {
    return (
      <div className="pv3 ph4 fw7">
        Loading...
        <br />
        <br />
      </div>
    );
  }

  if (!postalCode) {
    return null;
  }

  return (
    <div className="b pv3 ph4">
      {titleCase(street1)} {titleCase(street2)}
      <br />
      {titleCase(city)}, {state} {postalCode}
    </div>
  );
};

export default CustomerAddress;
