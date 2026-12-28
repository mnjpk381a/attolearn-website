# Public Affiliate listings source

The Affiliates page keeps listings hidden until `ATTO_PUBLIC_AFFILIATE_DIRECTORY_URL` is configured with an approved HTTPS endpoint. The endpoint must return the complete country-scoped set of active, publication-approved, opted-in profiles for `?country=AU` (or another selected ISO country code). It must apply revocations before responding and return `Cache-Control: no-store` or equivalent. Do not use the signed-in Affiliate dashboard or admin endpoint as this public source.

Expected response:

```json
{
  "countryScoped": true,
  "approvalApplied": true,
  "optInApplied": true,
  "profiles": [
    {
      "id": "public-profile-id",
      "displayName": "Approved public name",
      "description": "Approved public description",
      "publicUrl": "https://example.com/approved-public-profile",
      "countryCodes": ["AU"],
      "approvedCountryCodes": ["AU"],
      "status": "active",
      "publicApproved": true,
      "optedIn": true
    }
  ]
}
```

The website rejects the entire response if contract flags or any profile's approval, opt-in, active status or selected country fail validation. It returns only `id`, `displayName`, `description` and an optional HTTPS `publicUrl` to the browser. No contact, payout, customer or learner fields are forwarded. No source configured, an error, or zero approved profiles keeps the whole listing section hidden. Revalidation runs when the visitor changes country or returns to the tab.
