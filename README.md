This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Find a Tutor public directory

`/find-a-tutor` renders filters and safe empty/unavailable states now. Real profiles
remain hidden until `ATTO_PUBLIC_PROVIDER_DIRECTORY_URL` points to an approved
HTTPS public listing endpoint. The server sends `country`, `provider`, `subject`,
`year`, `curriculum`, `language`, `page` and `pageSize=12`. The endpoint must
filter and paginate the **complete country-scoped eligible set**, not only its
first page, and return:

```json
{
  "eligibilityApplied": true,
  "countryScoped": true,
  "filtersApplied": true,
  "paginated": true,
  "total": 0,
  "items": []
}
```

Each item needs `id`, `type` (`tutor` or `centre`), `displayName`,
`published: true`, `verificationComplete: true`, `optedIn: true` and a
`countryCodes` array containing the selected country. Optional public fields
are `summary`, `subjects`, `yearLevels`, `curricula`, `languages` and
`publicUrl`. Centre records also require `centreContactVerified: true` and an
approved HTTPS `publicUrl`. Tutor ratings and review counts are shown only for
tutors. A response that fails this contract displays no profiles.

The parent connection approval route and approved disclaimer are still needed
before a provider can be connected from this page. The current page offers
Family sign-in only; it does not create a connection.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
