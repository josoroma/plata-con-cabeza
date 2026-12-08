import {
  atomWithStorage,
  createJSONStorage,
  unstable_withStorageValidator as withStorageValidator,
} from 'jotai/utils'

import {
  INITIAL_JOURNAL,
  INITIAL_MISSIONS,
  INITIAL_SESSION,
  INITIAL_TICKET,
  STORAGE_KEY_JOURNAL,
  STORAGE_KEY_MISSIONS,
  STORAGE_KEY_SESSION,
  STORAGE_KEY_TICKET,
} from '@/app/(es)/simulador/constants'
import {
  isJournal,
  isMissionLog,
  isSession,
  isTicket,
} from '@/app/(es)/simulador/utils'

/*
 * Each atom renders its initial value on the server and on the first client
 * render, then picks up what localStorage holds once mounted. A stored value
 * that fails its check is ignored and the initial value stays.
 */

/** The market on screen: where the replay stands and what is open. */
export const sessionAtom = atomWithStorage(
  STORAGE_KEY_SESSION,
  INITIAL_SESSION,
  withStorageValidator(isSession)(createJSONStorage()),
)

/** Every closed trade since the account was last reset. */
export const journalAtom = atomWithStorage(
  STORAGE_KEY_JOURNAL,
  INITIAL_JOURNAL,
  withStorageValidator(isJournal)(createJSONStorage()),
)

/** The order ticket as the reader last left it. */
export const ticketAtom = atomWithStorage(
  STORAGE_KEY_TICKET,
  INITIAL_TICKET,
  withStorageValidator(isTicket)(createJSONStorage()),
)

/** Missions the reader has ticked off. */
export const missionsAtom = atomWithStorage(
  STORAGE_KEY_MISSIONS,
  INITIAL_MISSIONS,
  withStorageValidator(isMissionLog)(createJSONStorage()),
)
