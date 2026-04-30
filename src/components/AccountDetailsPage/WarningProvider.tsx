import React, {
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from 'react';
import { Alert } from '../General/Alert';

type Warning = Dispatch<SetStateAction<boolean>> | null;

const WarningContext = React.createContext<Warning>(null);

export function useWarning(...args: (undefined | null | string | number)[]) {
  const setWarning = useContext(WarningContext);

  if (setWarning === undefined) {
    throw new Error('useWarning must be used within a WarningProvider');
  }

  const warning = args.some((x) => x === null || x === undefined);

  useEffect(() => {
    if (warning) {
      setWarning?.(true);
    }
  }, [warning]);
}

export default function WarningProvider({ children }: { children: ReactNode }) {
  const [warning, setWarning] = useState(false);

  return (
    <WarningContext.Provider value={setWarning}>
      {warning && (
        <Alert
          type="warn"
          message="Sorry, certain information may be unavailable while we work through some technical issues."
        ></Alert>
      )}
      {children}
    </WarningContext.Provider>
  );
}
