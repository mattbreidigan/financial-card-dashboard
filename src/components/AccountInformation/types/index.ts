/**
 * Real-Time Funds treatement that an account was
 * granted after submitting an immediate payment.
 *
 * Instant treatment grants immediate access to
 * funds by increasing available credit.
 *
 * A null value signifies that either a
 * payment has not been made or standard treatment
 * was granted.
 */
export type RtfTreatment = 'INSTANT' | null;
