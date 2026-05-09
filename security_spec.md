# Security Specification - Nail Canvas

## Data Invariants
1. **Bookings**: Must have a valid date-time in the future (though Firestore rules can't easily check future dates, we validate the type). Must have client name and email.
2. **Enrollments**: Must select one of the three valid classes: Basic, Professional, Master.
3. **Reviews**: Rating must be between 1 and 5. Status is 'pending' by default. Only admins can change status to 'approved'.

## The Dirty Dozen Payloads (Targeting Rejection)
1. **Identity Spoofing**: Attempt to create a booking with a system-generated ID or a different user's ID.
2. **Resource Poisoning**: Enormous string in the 'comment' field of a review (e.g., 2MB).
3. **Privilege Escalation**: Attempt to update a review status from 'pending' to 'approved' as a non-admin.
4. **Invalid Enum**: Enrollment for a class called "MagicNails".
5. **Rating Overflow**: Review with a rating of 10.
6. **Bypassing Invariant**: Creating an enrollment without a student email.
7. **Shadow Field**: Adding `isBoss: true` to a review payload.
8. **Orphaned Writes**: Booking without a date.
9. **Malicious ID**: Creating a document with ID `../../etc/passwd`.
10. **Immutable Hijack**: Attempting to change `createdAt` on a confirmed booking.
11. **Negative Rating**: Review with a rating of -1.
12. **Admin Spoofing**: Attempting to create an entry in the `admins` collection directly.

## Rules Draft Strategy
- Use `isValidId()` for all document IDs.
- Use `isValidBooking()`, `isValidEnrollment()`, and `isValidReview()` helpers.
- Implement strict `affectedKeys().hasOnly()` for all updates.
- Admin check against a dedicated `admins` collection.
