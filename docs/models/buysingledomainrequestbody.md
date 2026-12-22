# BuySingleDomainRequestBody

## Example Usage

```typescript
import { BuySingleDomainRequestBody } from "@vercel/sdk/models/buysingledomainop.js";

let value: BuySingleDomainRequestBody = {
  autoRenew: false,
  years: 6366.02,
  expectedPrice: 9357.51,
  contactInformation: {
    firstName: "Ebony",
    lastName: "Graham",
    email: "Aaliyah_Predovic60@yahoo.com",
    phone: "439.308.5038 x5255",
    address1: "<value>",
    city: "Amberfurt",
    state: "North Dakota",
    zip: "89617",
    country: "Cocos (Keeling) Islands",
    additional: {
      "ca": {
        "firstName": "Jane",
        "lastName": "Doe",
        "email": "jane.doe@example.com",
        "phone": "+16135550123",
        "address1": "123 Example Street",
        "city": "Ottawa",
        "state": "CA-ON",
        "zip": "K1A 0B1",
        "country": "CA",
        "legal_type": "CCT",
        "lang_pref": "EN",
      },
    },
  },
};
```

## Fields

| Field                                                                                                                                                                                                                                                                                                | Type                                                                                                                                                                                                                                                                                                 | Required                                                                                                                                                                                                                                                                                             | Description                                                                                                                                                                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `autoRenew`                                                                                                                                                                                                                                                                                          | *boolean*                                                                                                                                                                                                                                                                                            | :heavy_check_mark:                                                                                                                                                                                                                                                                                   | Whether the domain should be auto-renewed before it expires. This can be configured later through the Vercel Dashboard or the [Update auto-renew for a domain](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/update-auto-renew-for-a-domain) endpoint.                      |
| `years`                                                                                                                                                                                                                                                                                              | *number*                                                                                                                                                                                                                                                                                             | :heavy_check_mark:                                                                                                                                                                                                                                                                                   | The number of years to purchase the domain for.                                                                                                                                                                                                                                                      |
| `expectedPrice`                                                                                                                                                                                                                                                                                      | *number*                                                                                                                                                                                                                                                                                             | :heavy_check_mark:                                                                                                                                                                                                                                                                                   | N/A                                                                                                                                                                                                                                                                                                  |
| `contactInformation`                                                                                                                                                                                                                                                                                 | [models.ContactInformation](../models/contactinformation.md)                                                                                                                                                                                                                                         | :heavy_check_mark:                                                                                                                                                                                                                                                                                   | The contact information for the domain. Some TLDs require additional contact information, which is sent in `additional`. Use the [Get contact info schema](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/get-contact-info-schema) endpoint to retrieve the required fields. |
| `languageCode`                                                                                                                                                                                                                                                                                       | *string*                                                                                                                                                                                                                                                                                             | :heavy_minus_sign:                                                                                                                                                                                                                                                                                   | The language code for the domain. For punycode domains, this must be provided. The list of supported language codes for a TLD can be retrieved from the [Get TLD](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/get-tld) endpoint.                                          |