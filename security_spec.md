# Security Specification — Stackforge

## 1. Data Invariants
1. Every document lives strictly under `/users/{userId}` where `userId == request.auth.uid` and `request.auth.token.email_verified == true`.
2. Every document includes `ownerId == request.auth.uid`, which is immutable after creation.
3. No subcollection record (`lessonProgress`, `setupProgress`, `sandboxes`, `projects`) can be created unless the parent `/users/{userId}` document exists and belongs to `request.auth.uid`.
4. All document IDs (`userId`, `lessonId`, `setupId`, `sandboxId`, `projectId`) must be `<= 128` characters and match `^[a-zA-Z0-9_\-]+$`.
5. All string fields enforce explicit `.size()` caps synchronized with `firebase-blueprint.json`.
6. All timestamps (`createdAt`, `updatedAt`) must equal `request.time`; `createdAt` is immutable on update.
7. `checkedTasks` on `projects` is strictly bounded to `size() <= 40` with first-element type validation when non-empty.
8. All `allow list` rules explicitly verify `userId == request.auth.uid && resource.data.ownerId == request.auth.uid`.
9. No shadow fields are permitted: creates verify `hasAll` + `hasOnly`, and updates use named action branches with `diff().affectedKeys().hasOnly(...)` wrapped by `isValid[Entity](incoming())`.

## 2. The "Dirty Dozen" Malicious Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated read/write** to `/users/alice/sandboxes/s1`.
2. **Cross-tenant read** where `bob` attempts `get` on `/users/alice/projects/p1`.
3. **Unverified email write** where `alice` has `email_verified: false` creating `/users/alice`.
4. **Identity spoofing** creating `/users/alice/sandboxes/s1` with `{ ownerId: "bob", ... }`.
5. **Shadow field injection** creating `/users/alice` with `{ ownerId: "alice", displayName: "A", activeTrackId: "foundations", isAdmin: true, ... }`.
6. **ID poisoning** creating `/users/alice/sandboxes/${"a".repeat(200)}` or ID containing spaces/symbols.
7. **Timestamp forgery** creating `/users/alice/projects/p1` with a client-supplied past/future `createdAt`.
8. **Immutable field mutation** updating `/users/alice/projects/p1` to change `createdAt` or `ownerId`.
9. **Oversized string poisoning** writing 100KB into `notes` (limit 4000/5000) or `html` (limit 30000).
10. **Invalid stage enum** updating `/users/alice/projects/p1` with `{ stage: "hacked" }`.
11. **Unbounded array poisoning** setting `checkedTasks` to 50 items (limit 40) or `[123]`.
12. **Blanket list scraping** attempting `list` on `/users/alice/lessonProgress` as `bob`.
