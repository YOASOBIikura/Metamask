import {
  AccountsController,
  type AccountsControllerMessenger,
  type AccountsControllerState,
} from '@metamask/accounts-controller';
import type { ControllerInitFunction } from '../../types';
import { logAccountsControllerCreation } from './utils';
import { defaultAccountsControllerState } from './constants';

// Export constants
export * from './constants';

/**
 * Initialize the AccountsController.
 *
 * @param request - The request object.
 * @returns The AccountsController.
 */
export const accountsControllerInit: ControllerInitFunction<
  AccountsController,
  AccountsControllerMessenger
> = (request) => {
  const { controllerMessenger, persistedState } = request;

  const persistedAccountsState = persistedState.AccountsController;
  
  // Ensure internalAccounts exists in persisted state
  const accountControllerState = persistedAccountsState
    ? {
        ...defaultAccountsControllerState,
        ...persistedAccountsState,
        // Ensure internalAccounts is always present
        internalAccounts: persistedAccountsState.internalAccounts ?? defaultAccountsControllerState.internalAccounts,
      }
    : defaultAccountsControllerState;

  logAccountsControllerCreation(accountControllerState);

  const controller = new AccountsController({
    messenger: controllerMessenger,
    state: accountControllerState,
  });

  return { controller };
};
