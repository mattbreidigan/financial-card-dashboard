import * as useAccountIdQuery from '../utils/hooks/useAccountIdQuery';
import { UseAccountIdQueryResult } from '../utils/hooks/useAccountIdQuery';

const defaultResult = {
  loading: false,
  networkStatus: 1,
};

export const setupAccountIdQuery = <TData = any>(
  data: TData,
  overrideOtherParams?: Omit<UseAccountIdQueryResult<TData>, 'data'>,
) => {
  const response = {
    ...defaultResult,
    ...overrideOtherParams,
    data,
  } as UseAccountIdQueryResult<TData>;
  jest.spyOn(useAccountIdQuery, 'useAccountIdQuery').mockReturnValue(response);
};
