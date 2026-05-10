# Security Specification: Traveloop

## 1. Data Invariants
- A user can only access their own profile (`/users/{userId}`).
- A user can only access and modify trips, itineraries, destinations, and preferences that are nested under their own `{userId}` path.
- The `userId` field in all documents must strictly match `request.auth.uid`.
- Document IDs must conform to a strict regex validation: `^[a-zA-Z0-9_\-]+$`.
- Timestamps (`createdAt`, `updatedAt`) must match `request.time`.
- String fields must be size-constrained to prevent "Denial of Wallet" attacks.

## 2. The "Dirty Dozen" Payloads

1. **Identity Spoofing (Trip):** Try to create a trip under another user's `userId` path.
2. **Ghost Field (Trip):** Try to create a trip with an extra field `isAdmin: true`.
3. **Value Poisoning (Trip):** Try to update `status` to an invalid string `hacked_status`.
4. **Denial of Wallet (Destination):** Try to create a saved destination with a 2MB `notes` string.
5. **ID Poisoning (Trip):** Try to read or update a trip with a document ID containing special characters `../../admin`.
6. **Immortal Field Update (User):** Try to update `createdAt` of a user profile.
7. **Temporal Constraint (Trip):** Try to pass a future timestamp from the client for `updatedAt`.
8. **Orphaned Write (Itinerary):** Try to create an itinerary for a trip that does not exist. (Assuming we check if the parent trip exists).
9. **Role Escalation:** Not applicable (no RBAC currently), but try to modify `userId` after creation.
10. **Query Trust Leak (List Trips):** Submitting a list query for `/users/{userId}/trips` where `userId` is not `request.auth.uid`.
11. **Type Poisoning:** Try to set `cost` of an `ItineraryItem` to a string instead of a number.
12. **Unauthenticated Access:** Try to read any document without being signed in.

## 3. The Test Runner
A test file `firestore.rules.test.ts` will verify that these payloads return PERMISSION_DENIED.
