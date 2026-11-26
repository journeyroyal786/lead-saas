# Provider adapters
Implement a separate adapter for each vendor and test it with fixture responses.
Adapters must:
- use official APIs or licensed access
- obey provider rate limits and contractual terms
- capture provenance and timestamps
- avoid guessed contact details
- return normalized records
- expose provider costs/usage where available
- support retries only for transient failures
