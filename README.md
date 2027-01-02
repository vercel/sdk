<p align="center">
  <a href="https://vercel.com">
    <img src="https://assets.vercel.com/image/upload/v1588805858/repositories/vercel/logo.png" height="96">
    <h3 align="center">Vercel</h3>
  </a>
  <p align="center">Develop. Preview. Ship.</p>
</p>

[Join the Vercel Community](https://community.vercel.com/)

# @vercel/sdk

The `@vercel/sdk` is a type-safe Typescript SDK that gives you full control over the entire Vercel platform through the [Vercel REST API](https://vercel.com/docs/rest-api).

<div align="left">
    <a href="https://www.speakeasy.com/?utm_source=@vercel/sdk&utm_campaign=typescript"><img src="https://custom-icon-badges.demolab.com/badge/-Built%20By%20Speakeasy-212015?style=for-the-badge&logoColor=FBE331&logo=speakeasy&labelColor=545454" /></a>
    <a href="https://opensource.org/licenses/MIT">
        <img src="https://img.shields.io/badge/License-MIT-blue.svg" style="width: 100px; height: 28px;" />
    </a>
</div>

<!-- No Summary [summary] -->

<!-- Start Table of Contents [toc] -->
## Table of Contents
<!-- $toc-max-depth=2 -->
* [@vercel/sdk](#vercelsdk)
  * [SDK Installation](#sdk-installation)
  * [Requirements](#requirements)
  * [Access Tokens](#access-tokens)
  * [Authentication](#authentication)
  * [SDK Example Usage](#sdk-example-usage)
  * [Available Resources and Operations](#available-resources-and-operations)
  * [Standalone functions](#standalone-functions)
  * [File uploads](#file-uploads)
  * [Retries](#retries)
  * [Error Handling](#error-handling)
  * [Server Selection](#server-selection)
  * [Custom HTTP Client](#custom-http-client)
  * [Debugging](#debugging)
* [Development](#development)
  * [Maturity](#maturity)
  * [Contributions](#contributions)

<!-- End Table of Contents [toc] -->

<!-- Start SDK Installation [installation] -->
## SDK Installation

The SDK can be installed with either [npm](https://www.npmjs.com/), [pnpm](https://pnpm.io/), [bun](https://bun.sh/) or [yarn](https://classic.yarnpkg.com/en/) package managers.

### NPM

```bash
npm add @vercel/sdk
```

### PNPM

```bash
pnpm add @vercel/sdk
```

### Bun

```bash
bun add @vercel/sdk
```

### Yarn

```bash
yarn add @vercel/sdk
```

> [!NOTE]
> This package is published as an ES Module (ESM) only. For applications using
> CommonJS, use `await import("@vercel/sdk")` to import and use this package.
<!-- End SDK Installation [installation] -->

<!-- Start Requirements [requirements] -->
## Requirements

For supported JavaScript runtimes, please consult [RUNTIMES.md](RUNTIMES.md).

### Lazy operation loading in Node.js

The `/node` entry point and its lazy SDK classes are generated for every SDK. No `gen.yaml` flag is needed; Node.js applications opt in to loading operation functions on first use by changing their import:

```typescript
import { Vercel } from "@vercel/sdk/node";

const sdk = new Vercel();
```

The `/node` entry point keeps the same method signatures, pagination behaviour, and response helpers. Operation modules load through dynamic imports when a method is called. Models and error classes are shared with the standard entry points, rather than bundled into separate copies.

The standard package entry point and SDK subpaths retain their static imports. Keep using those entry points in browser bundles, including IIFE and UMD builds, to avoid dynamic-import chunks. Custom root exports may still load additional modules.

The Node SDK classes live in `src/sdk/*.lazy.ts`. Custom code regions in the standard SDK classes are not copied to these classes; apply any required customisations to their separate regions. Accept-header enums have the same values, but their enum objects are specific to each entry point.

Generated model schemas are constructed synchronously and cached on first use with either entry point. Importing a model does not construct its schema; parsing or inspecting a schema does. This does not require changing the configured Zod version.

`Object.freeze`, `Object.seal`, and `Object.preventExtensions` construct the schema and apply to the cached Zod object. Zod's own restrictions on frozen schemas still apply, including methods that install properties on first access.
<!-- End Requirements [requirements] -->

## Access Tokens

You need to pass a valid access token to be able to use any resource or operation. Refer to [Creating an Access Token](https://vercel.com/docs/rest-api#authentication) to learn how to create one. Make sure that you create a token with the correct Vercel [scope](https://vercel.com/docs/dashboard-features#scope-selector). 
If you face permission (403) errors when you are already sending a token, it can be one of the following problems:
- The token you are using has expired. Check the expiry date of the token in the Vercel dashboard.
- The token does not have access to the correct scope, either not the right team or it does not have account level access.
- The resource or operation you are trying to use is not available for that team. For example, AccessGroups is an Enterprise only feature and you are using a token for a team on the pro plan.

<!-- Start Authentication [security] -->
## Authentication

### Per-Client Security Schemes

This SDK supports the following security scheme globally:

| Name          | Type | Scheme      |
| ------------- | ---- | ----------- |
| `bearerToken` | http | HTTP Bearer |

To authenticate with the API the `bearerToken` parameter must be set when initializing the SDK client instance. For example:
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.replaceDomainsByDomainRecords({
    domain: "example.com",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });

  console.log(result);
}

run();

```
<!-- End Authentication [security] -->

<!-- Start SDK Example Usage [usage] -->
## SDK Example Usage

### Update an existing project

Update the fields of a project using either its name or id.

```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.projects.updateProject({
    idOrName: "prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
    requestBody: {
      name: "a-project-name",
      sandbox: {
        region: "iad1",
        failoverRegions: [
          "sfo1",
          "cle1",
        ],
      },
    },
  });

  console.log(result);
}

run();

```
<!-- End SDK Example Usage [usage] -->

<!-- Start Available Resources and Operations [operations] -->
## Available Resources and Operations

<details open>
<summary>Available methods</summary>

### [Vercel SDK](docs/sdks/vercel/README.md)

* [replaceDomainsByDomainRecords](docs/sdks/vercel/README.md#replacedomainsbydomainrecords)
* [getDomainsRecordsByRecordId](docs/sdks/vercel/README.md#getdomainsrecordsbyrecordid)
* [createApiKeys](docs/sdks/vercel/README.md#createapikeys)
* [createSpeedInsightsToggle](docs/sdks/vercel/README.md#createspeedinsightstoggle)
* [createWebInsightsToggle](docs/sdks/vercel/README.md#createwebinsightstoggle)

### [AccessGroups](docs/sdks/accessgroups/README.md)

* [readAccessGroup](docs/sdks/accessgroups/README.md#readaccessgroup) - Reads an access group
* [updateAccessGroup](docs/sdks/accessgroups/README.md#updateaccessgroup) - Update an access group
* [deleteAccessGroup](docs/sdks/accessgroups/README.md#deleteaccessgroup) - Deletes an access group
* [listAccessGroupMembers](docs/sdks/accessgroups/README.md#listaccessgroupmembers) - List members of an access group
* [listAccessGroups](docs/sdks/accessgroups/README.md#listaccessgroups) - List access groups for a team, project or member
* [createAccessGroup](docs/sdks/accessgroups/README.md#createaccessgroup) - Creates an access group
* [listAccessGroupProjects](docs/sdks/accessgroups/README.md#listaccessgroupprojects) - List projects of an access group
* [createAccessGroupProject](docs/sdks/accessgroups/README.md#createaccessgroupproject) - Create an access group project
* [readAccessGroupProject](docs/sdks/accessgroups/README.md#readaccessgroupproject) - Reads an access group project
* [updateAccessGroupProject](docs/sdks/accessgroups/README.md#updateaccessgroupproject) - Update an access group project
* [deleteAccessGroupProject](docs/sdks/accessgroups/README.md#deleteaccessgroupproject) - Delete an access group project

### [AiGateway](docs/sdks/aigateway/README.md)

* [createAiGatewayByokCredential](docs/sdks/aigateway/README.md#createaigatewaybyokcredential) - Create a BYOK credential
* [listAiGatewayByokCredentials](docs/sdks/aigateway/README.md#listaigatewaybyokcredentials) - List BYOK credentials
* [getAiGatewayByokCredential](docs/sdks/aigateway/README.md#getaigatewaybyokcredential) - Get a BYOK credential
* [updateAiGatewayByokCredential](docs/sdks/aigateway/README.md#updateaigatewaybyokcredential) - Update a BYOK credential
* [deleteAiGatewayByokCredential](docs/sdks/aigateway/README.md#deleteaigatewaybyokcredential) - Delete a BYOK credential
* [createAiGatewayVirtualModelConfig](docs/sdks/aigateway/README.md#createaigatewayvirtualmodelconfig) - Create virtual model config
* [getAiGatewayVirtualModelConfig](docs/sdks/aigateway/README.md#getaigatewayvirtualmodelconfig) - Get virtual model config
* [updateAiGatewayVirtualModelConfig](docs/sdks/aigateway/README.md#updateaigatewayvirtualmodelconfig) - Update virtual model config
* [deleteAiGatewayVirtualModelConfig](docs/sdks/aigateway/README.md#deleteaigatewayvirtualmodelconfig) - Delete virtual model config
* [listAiGatewayVirtualModelConfigs](docs/sdks/aigateway/README.md#listaigatewayvirtualmodelconfigs) - List virtual model configs
* [getAiGatewayVirtualModelConfigBySlug](docs/sdks/aigateway/README.md#getaigatewayvirtualmodelconfigbyslug) - Get virtual model config
* [updateAiGatewayVirtualModelConfigBySlug](docs/sdks/aigateway/README.md#updateaigatewayvirtualmodelconfigbyslug) - Update virtual model config
* [deleteAiGatewayVirtualModelConfigBySlug](docs/sdks/aigateway/README.md#deleteaigatewayvirtualmodelconfigbyslug) - Delete virtual model config
* [listAiGatewayRouters](docs/sdks/aigateway/README.md#listaigatewayrouters) - List AI Gateway routers
* [createAiGatewayRule](docs/sdks/aigateway/README.md#createaigatewayrule) - Create rule
* [listAiGatewayRules](docs/sdks/aigateway/README.md#listaigatewayrules) - List rules
* [updateAiGatewayRule](docs/sdks/aigateway/README.md#updateaigatewayrule) - Update rule
* [deleteAiGatewayRule](docs/sdks/aigateway/README.md#deleteaigatewayrule) - Delete rule
* [listAiGatewayBudgets](docs/sdks/aigateway/README.md#listaigatewaybudgets) - List AI Gateway budgets
* [upsertAiGatewayBudget](docs/sdks/aigateway/README.md#upsertaigatewaybudget) - Upsert AI Gateway budget
* [archiveAiGatewayBudget](docs/sdks/aigateway/README.md#archiveaigatewaybudget) - Archive AI Gateway budget
* [listAiGatewayBudgetDefaults](docs/sdks/aigateway/README.md#listaigatewaybudgetdefaults) - List AI Gateway budget defaults
* [upsertAiGatewayBudgetDefault](docs/sdks/aigateway/README.md#upsertaigatewaybudgetdefault) - Upsert AI Gateway budget default
* [archiveAiGatewayBudgetDefault](docs/sdks/aigateway/README.md#archiveaigatewaybudgetdefault) - Archive AI Gateway budget default
* [updateApiKeyQuota](docs/sdks/aigateway/README.md#updateapikeyquota) - Update an AI Gateway API key budget

### [Aliases](docs/sdks/aliases/README.md)

* [listDeploymentAliases](docs/sdks/aliases/README.md#listdeploymentaliases) - List Deployment Aliases
* [assignAlias](docs/sdks/aliases/README.md#assignalias) - Assign an Alias
* [listAliases](docs/sdks/aliases/README.md#listaliases) - List aliases
* [getAlias](docs/sdks/aliases/README.md#getalias) - Get an Alias
* [deleteAlias](docs/sdks/aliases/README.md#deletealias) - Delete an Alias
* [patchUrlProtectionBypass](docs/sdks/aliases/README.md#patchurlprotectionbypass) - Update the protection bypass for a URL
* [getUrlProtectionBypass](docs/sdks/aliases/README.md#geturlprotectionbypass) - Get the shareable links for a URL

### [Artifacts](docs/sdks/artifacts/README.md)

* [recordEvents](docs/sdks/artifacts/README.md#recordevents) - Record an artifacts cache usage event
* [status](docs/sdks/artifacts/README.md#status) - Get status of Remote Caching for this principal
* [uploadArtifact](docs/sdks/artifacts/README.md#uploadartifact) - Upload a cache artifact
* [downloadArtifact](docs/sdks/artifacts/README.md#downloadartifact) - Download a cache artifact
* [artifactExists](docs/sdks/artifacts/README.md#artifactexists) - Check if a cache artifact exists
* [artifactQuery](docs/sdks/artifacts/README.md#artifactquery) - Query information about an artifact
* [deleteAllArtifacts](docs/sdks/artifacts/README.md#deleteallartifacts) - Delete all cache artifacts

### [Authentication](docs/sdks/authentication/README.md)

* [exchangeSsoToken](docs/sdks/authentication/README.md#exchangessotoken) - SSO Token Exchange
* [listAuthTokens](docs/sdks/authentication/README.md#listauthtokens) - List Auth Tokens
* [createAuthToken](docs/sdks/authentication/README.md#createauthtoken) - Create an Auth Token
* [getAuthToken](docs/sdks/authentication/README.md#getauthtoken) - Get Auth Token Metadata
* [deleteAuthToken](docs/sdks/authentication/README.md#deleteauthtoken) - Delete an authentication token

### [Billing](docs/sdks/billing/README.md)

* [buyCredits](docs/sdks/billing/README.md#buycredits) - Purchase credits

### [BulkRedirects](docs/sdks/bulkredirects/README.md)

* [stageRedirects](docs/sdks/bulkredirects/README.md#stageredirects) - Stages new redirects for a project.
* [getRedirects](docs/sdks/bulkredirects/README.md#getredirects) - Gets project-level redirects.
* [deleteRedirects](docs/sdks/bulkredirects/README.md#deleteredirects) - Delete project-level redirects.
* [editRedirect](docs/sdks/bulkredirects/README.md#editredirect) - Edit a project-level redirect.
* [restoreRedirects](docs/sdks/bulkredirects/README.md#restoreredirects) - Restore staged project-level redirects to their production version.
* [getVersions](docs/sdks/bulkredirects/README.md#getversions) - Get the version history for a project's redirects.
* [updateVersion](docs/sdks/bulkredirects/README.md#updateversion) - Promote a staging version to production or restore a previous production version.

### [Certs](docs/sdks/certs/README.md)

* [getCertById](docs/sdks/certs/README.md#getcertbyid) - Get cert by id
* [removeCert](docs/sdks/certs/README.md#removecert) - Remove cert
* [getCerts](docs/sdks/certs/README.md#getcerts) - Get certs
* [issueCert](docs/sdks/certs/README.md#issuecert) - Issue a new cert
* [uploadCert](docs/sdks/certs/README.md#uploadcert) - Upload a cert

### [~~Checks~~](docs/sdks/checks/README.md)

* [~~createCheck~~](docs/sdks/checks/README.md#createcheck) - Deprecated: 
. Creates a new Check :warning: **Deprecated**
* [~~getAllChecks~~](docs/sdks/checks/README.md#getallchecks) - Deprecated: 
. Retrieve a list of all checks :warning: **Deprecated**
* [~~getCheck~~](docs/sdks/checks/README.md#getcheck) - Deprecated: 
. Get a single check :warning: **Deprecated**
* [~~updateCheck~~](docs/sdks/checks/README.md#updatecheck) - Deprecated: 
. Update a check :warning: **Deprecated**
* [~~rerequestCheck~~](docs/sdks/checks/README.md#rerequestcheck) - Deprecated: 
. Rerequest a check :warning: **Deprecated**

### [ChecksV2](docs/sdks/checksv2/README.md)

* [listProjectChecks](docs/sdks/checksv2/README.md#listprojectchecks) - List all checks for a project
* [createProjectCheck](docs/sdks/checksv2/README.md#createprojectcheck) - Create a check
* [getProjectCheck](docs/sdks/checksv2/README.md#getprojectcheck) - Get a check
* [updateProjectCheck](docs/sdks/checksv2/README.md#updateprojectcheck) - Update a check
* [deleteProjectCheck](docs/sdks/checksv2/README.md#deleteprojectcheck) - Delete a check
* [listCheckRuns](docs/sdks/checksv2/README.md#listcheckruns) - List runs for a check
* [listDeploymentCheckRuns](docs/sdks/checksv2/README.md#listdeploymentcheckruns) - List check runs for a deployment
* [createDeploymentCheckRun](docs/sdks/checksv2/README.md#createdeploymentcheckrun) - Create a check run
* [getDeploymentCheckRun](docs/sdks/checksv2/README.md#getdeploymentcheckrun) - Get a check run
* [updateDeploymentCheckRun](docs/sdks/checksv2/README.md#updatedeploymentcheckrun) - Update a check run

### [Connect](docs/sdks/connect/README.md)

* [listConnectors](docs/sdks/connect/README.md#listconnectors) - List connectors
* [getConnector](docs/sdks/connect/README.md#getconnector) - Get a connector
* [deleteConnector](docs/sdks/connect/README.md#deleteconnector) - Delete a connector
* [updateConnector](docs/sdks/connect/README.md#updateconnector) - Update a connector
* [replaceConnectorTriggerDestinations](docs/sdks/connect/README.md#replaceconnectortriggerdestinations) - Update connector trigger destinations
* [ejectManagedConnector](docs/sdks/connect/README.md#ejectmanagedconnector) - Eject a managed connector
* [listConnectorProjectConnections](docs/sdks/connect/README.md#listconnectorprojectconnections) - List projects for a connector
* [getConnectorProjectConnection](docs/sdks/connect/README.md#getconnectorprojectconnection) - Get a connector project connection
* [upsertConnectorProjectConnection](docs/sdks/connect/README.md#upsertconnectorprojectconnection) - Create or update a connector project connection
* [deleteConnectorProjectConnection](docs/sdks/connect/README.md#deleteconnectorprojectconnection) - Disconnect a connector from a project
* [disconnectConnectorProjectEnvironment](docs/sdks/connect/README.md#disconnectconnectorprojectenvironment) - Disconnect a connector from a project environment
* [listProjectConnectorConnections](docs/sdks/connect/README.md#listprojectconnectorconnections) - List connectors for a project

### [Daemons](docs/sdks/daemons/README.md)

* [getProjectBoxes](docs/sdks/daemons/README.md#getprojectboxes) - Get project daemons
* [putProjectDaemonInstances](docs/sdks/daemons/README.md#putprojectdaemoninstances) - Override a project daemon's instance counts
* [restartProjectDaemonInstance](docs/sdks/daemons/README.md#restartprojectdaemoninstance) - Force restart a project daemon instance

### [Deployments](docs/sdks/deployments/README.md)

* [getDeploymentEvents](docs/sdks/deployments/README.md#getdeploymentevents) - Get deployment events
* [updateIntegrationDeploymentAction](docs/sdks/deployments/README.md#updateintegrationdeploymentaction) - Update deployment integration action
* [getDeployment](docs/sdks/deployments/README.md#getdeployment) - Get a deployment by ID or URL
* [createDeployment](docs/sdks/deployments/README.md#createdeployment) - Create a new deployment
* [cancelDeployment](docs/sdks/deployments/README.md#canceldeployment) - Cancel a deployment
* [uploadFile](docs/sdks/deployments/README.md#uploadfile) - Upload Deployment Files
* [listDeploymentFiles](docs/sdks/deployments/README.md#listdeploymentfiles) - List Deployment Files
* [getDeploymentFileContents](docs/sdks/deployments/README.md#getdeploymentfilecontents) - Get Deployment File Contents
* [getDeployments](docs/sdks/deployments/README.md#getdeployments) - List deployments
* [deleteDeployment](docs/sdks/deployments/README.md#deletedeployment) - Delete a Deployment

### [Dns](docs/sdks/dns/README.md)

* [getRecords](docs/sdks/dns/README.md#getrecords) - List existing DNS records
* [createRecord](docs/sdks/dns/README.md#createrecord) - Create a DNS record
* [updateRecord](docs/sdks/dns/README.md#updaterecord) - Update an existing DNS record
* [removeRecord](docs/sdks/dns/README.md#removerecord) - Delete a DNS record

### [Domains](docs/sdks/domains/README.md)

* [getDomainConfig](docs/sdks/domains/README.md#getdomainconfig) - Get a Domain's configuration
* [getDomainVerificationRecord](docs/sdks/domains/README.md#getdomainverificationrecord) - Get Domain Verification Record
* [claimDomainOwnership](docs/sdks/domains/README.md#claimdomainownership) - Claim Domain Ownership
* [getDomainProjectDomains](docs/sdks/domains/README.md#getdomainprojectdomains) - List Project Domains by Apex Domain
* [getDomain](docs/sdks/domains/README.md#getdomain) - Get Information for a Single Domain
* [getDomains](docs/sdks/domains/README.md#getdomains) - List all the domains
* [createOrTransferDomain](docs/sdks/domains/README.md#createortransferdomain) - Add an existing domain to the Vercel platform
* [patchDomain](docs/sdks/domains/README.md#patchdomain) - Update or move apex domain
* [deleteDomain](docs/sdks/domains/README.md#deletedomain) - Remove a domain by name

### [DomainsRegistrar](docs/sdks/domainsregistrar/README.md)

* [searchDomains](docs/sdks/domainsregistrar/README.md#searchdomains) - Get Domain Availability and Pricing
* [getSupportedTlds](docs/sdks/domainsregistrar/README.md#getsupportedtlds) - Get supported TLDs
* [getTld](docs/sdks/domainsregistrar/README.md#gettld) - Get TLD
* [getTldPrice](docs/sdks/domainsregistrar/README.md#gettldprice) - Get TLD price data
* [getDomainAvailability](docs/sdks/domainsregistrar/README.md#getdomainavailability) - Get availability for a domain
* [getDomainPrice](docs/sdks/domainsregistrar/README.md#getdomainprice) - Get price data for a domain
* [getBulkPrice](docs/sdks/domainsregistrar/README.md#getbulkprice) - Get price data for multiple domains
* [getBulkAvailability](docs/sdks/domainsregistrar/README.md#getbulkavailability) - Get availability for multiple domains
* [getContactInfoSchema](docs/sdks/domainsregistrar/README.md#getcontactinfoschema) - Get contact info schema
* [getDomainAuthCode](docs/sdks/domainsregistrar/README.md#getdomainauthcode) - Get the auth code for a domain
* [buySingleDomain](docs/sdks/domainsregistrar/README.md#buysingledomain) - Buy a domain
* [buyDomains](docs/sdks/domainsregistrar/README.md#buydomains) - Buy multiple domains
* [transferInDomain](docs/sdks/domainsregistrar/README.md#transferindomain) - Transfer-in a domain
* [getDomainTransferIn](docs/sdks/domainsregistrar/README.md#getdomaintransferin) - Get a domain's transfer status
* [renewDomain](docs/sdks/domainsregistrar/README.md#renewdomain) - Renew a domain
* [updateDomainAutoRenew](docs/sdks/domainsregistrar/README.md#updatedomainautorenew) - Update auto-renew for a domain
* [updateDomainNameservers](docs/sdks/domainsregistrar/README.md#updatedomainnameservers) - Update nameservers for a domain
* [getDomainContactVerification](docs/sdks/domainsregistrar/README.md#getdomaincontactverification) - Get contact verification status for a domain
* [getOrder](docs/sdks/domainsregistrar/README.md#getorder) - Get a domain order

### [Drains](docs/sdks/drains/README.md)

* [createDrain](docs/sdks/drains/README.md#createdrain) - Create a new Drain
* [getDrains](docs/sdks/drains/README.md#getdrains) - Retrieve a list of all Drains
* [deleteDrain](docs/sdks/drains/README.md#deletedrain) - Delete a drain
* [getDrain](docs/sdks/drains/README.md#getdrain) - Find a Drain by id
* [updateDrain](docs/sdks/drains/README.md#updatedrain) - Update an existing Drain
* [testDrain](docs/sdks/drains/README.md#testdrain) - Validate Drain delivery configuration

### [Drives](docs/sdks/drives/README.md)

* [listDrivesV1](docs/sdks/drives/README.md#listdrivesv1) - List drives
* [getDriveV1](docs/sdks/drives/README.md#getdrivev1) - Get a drive
* [deleteDriveV1](docs/sdks/drives/README.md#deletedrivev1) - Delete a drive
* [getOrCreateDriveV1](docs/sdks/drives/README.md#getorcreatedrivev1) - Get or create a drive
* [forkDriveV1](docs/sdks/drives/README.md#forkdrivev1) - Fork a drive
* [createDriveSnapshot](docs/sdks/drives/README.md#createdrivesnapshot) - Create a drive snapshot
* [listDriveSnapshots](docs/sdks/drives/README.md#listdrivesnapshots) - List drive snapshots
* [getDriveSnapshot](docs/sdks/drives/README.md#getdrivesnapshot) - Get a drive snapshot
* [forkDriveSnapshotV1](docs/sdks/drives/README.md#forkdrivesnapshotv1) - Fork a drive snapshot
* [deleteDriveSnapshot](docs/sdks/drives/README.md#deletedrivesnapshot) - Delete a drive snapshot
* [getDriveFsCapabilities](docs/sdks/drives/README.md#getdrivefscapabilities) - Get drive filesystem capabilities
* [getDriveFsStat](docs/sdks/drives/README.md#getdrivefsstat) - Get a drive file
* [listDriveFsFiles](docs/sdks/drives/README.md#listdrivefsfiles) - List drive files
* [readDriveFsFile](docs/sdks/drives/README.md#readdrivefsfile) - Read a drive file
* [flushDriveFs](docs/sdks/drives/README.md#flushdrivefs) - Flush a drive
* [writeDriveFsFile](docs/sdks/drives/README.md#writedrivefsfile) - Write a drive file
* [importDriveFs](docs/sdks/drives/README.md#importdrivefs) - Import a tar archive into a drive
* [removeDriveFsFile](docs/sdks/drives/README.md#removedrivefsfile) - Remove a drive file
* [renameDriveFsFile](docs/sdks/drives/README.md#renamedrivefsfile) - Rename a drive file
* [batchDriveFs](docs/sdks/drives/README.md#batchdrivefs) - Change drive files in a batch
* [exportDriveFs](docs/sdks/drives/README.md#exportdrivefs) - Export drive files

### [EdgeCache](docs/sdks/edgecache/README.md)

* [invalidateByTags](docs/sdks/edgecache/README.md#invalidatebytags) - Invalidate by tag
* [dangerouslyDeleteByTags](docs/sdks/edgecache/README.md#dangerouslydeletebytags) - Dangerously delete by tag
* [invalidateBySrcImages](docs/sdks/edgecache/README.md#invalidatebysrcimages) - Invalidate by source image
* [dangerouslyDeleteBySrcImages](docs/sdks/edgecache/README.md#dangerouslydeletebysrcimages) - Dangerously delete by source image

### [Environment](docs/sdks/environment/README.md)

* [createSharedEnvVariable](docs/sdks/environment/README.md#createsharedenvvariable) - Create one or more shared environment variables
* [listSharedEnvVariable](docs/sdks/environment/README.md#listsharedenvvariable) - Lists all Shared Environment Variables for a team
* [updateSharedEnvVariable](docs/sdks/environment/README.md#updatesharedenvvariable) - Updates one or more shared environment variables
* [deleteSharedEnvVariable](docs/sdks/environment/README.md#deletesharedenvvariable) - Delete one or more Env Var
* [getSharedEnvVar](docs/sdks/environment/README.md#getsharedenvvar) - Retrieve the decrypted value of a Shared Environment Variable by id.
* [unlinkSharedEnvVariable](docs/sdks/environment/README.md#unlinksharedenvvariable) - Disconnects a shared environment variable for a given project
* [createCustomEnvironment](docs/sdks/environment/README.md#createcustomenvironment) - Create a custom environment for the current project.
* [getProjectsByIdOrNameCustomEnvironments](docs/sdks/environment/README.md#getprojectsbyidornamecustomenvironments) - Retrieve custom environments
* [getCustomEnvironment](docs/sdks/environment/README.md#getcustomenvironment) - Retrieve a custom environment
* [updateCustomEnvironment](docs/sdks/environment/README.md#updatecustomenvironment) - Update a custom environment
* [removeCustomEnvironment](docs/sdks/environment/README.md#removecustomenvironment) - Remove a custom environment

### [FeatureFlags](docs/sdks/featureflags/README.md)

* [signFlagOverrides](docs/sdks/featureflags/README.md#signflagoverrides) - Sign flag overrides
* [listFlagsV2](docs/sdks/featureflags/README.md#listflagsv2) - List flags
* [listFlags](docs/sdks/featureflags/README.md#listflags) - List flags
* [createFlag](docs/sdks/featureflags/README.md#createflag) - Create a flag
* [getFlag](docs/sdks/featureflags/README.md#getflag) - Get a flag
* [updateFlag](docs/sdks/featureflags/README.md#updateflag) - Update a flag
* [deleteFlag](docs/sdks/featureflags/README.md#deleteflag) - Delete a flag
* [listFlagVersions](docs/sdks/featureflags/README.md#listflagversions) - List flag versions
* [getFlagSettings](docs/sdks/featureflags/README.md#getflagsettings) - Get project flag settings
* [updateFlagSettings](docs/sdks/featureflags/README.md#updateflagsettings) - Update project flag settings
* [listFlagLabels](docs/sdks/featureflags/README.md#listflaglabels) - List attribute labels
* [listFlagLabelCounts](docs/sdks/featureflags/README.md#listflaglabelcounts) - List attribute label counts
* [lookupFlagLabels](docs/sdks/featureflags/README.md#lookupflaglabels) - Look up attribute labels
* [listTeamFlagSettings](docs/sdks/featureflags/README.md#listteamflagsettings) - List team project flag settings
* [listTeamFlagsV2](docs/sdks/featureflags/README.md#listteamflagsv2) - List all flags for a team
* [listTeamFlags](docs/sdks/featureflags/README.md#listteamflags) - List all flags for a team
* [createFlagSegment](docs/sdks/featureflags/README.md#createflagsegment) - Create a segment
* [listFlagSegments](docs/sdks/featureflags/README.md#listflagsegments) - List segments
* [getFlagSegment](docs/sdks/featureflags/README.md#getflagsegment) - Get a segment
* [deleteFlagSegment](docs/sdks/featureflags/README.md#deleteflagsegment) - Delete a segment
* [updateFlagSegment](docs/sdks/featureflags/README.md#updateflagsegment) - Update a segment
* [getDeploymentFeatureFlags](docs/sdks/featureflags/README.md#getdeploymentfeatureflags) - Retrieve the feature flags of a deployment
* [getSDKKeys](docs/sdks/featureflags/README.md#getsdkkeys) - Get all SDK keys
* [createSDKKey](docs/sdks/featureflags/README.md#createsdkkey) - Create an SDK key
* [deleteSDKKey](docs/sdks/featureflags/README.md#deletesdkkey) - Delete an SDK key
* [getFlagsProjectConnections](docs/sdks/featureflags/README.md#getflagsprojectconnections) - List flags project connections
* [createFlagsProjectConnection](docs/sdks/featureflags/README.md#createflagsprojectconnection) - Connect a project to the flags of this project
* [deleteFlagsProjectConnection](docs/sdks/featureflags/README.md#deleteflagsprojectconnection) - Disconnect a project from the flags of this project

### [GlobalConfig](docs/sdks/globalconfig/README.md)

* [getEdgeConfigs](docs/sdks/globalconfig/README.md#getedgeconfigs) - Get Global Configs
* [createEdgeConfig](docs/sdks/globalconfig/README.md#createedgeconfig) - Create a Global Config
* [getEdgeConfig](docs/sdks/globalconfig/README.md#getedgeconfig) - Get a Global Config
* [updateEdgeConfig](docs/sdks/globalconfig/README.md#updateedgeconfig) - Update a Global Config
* [deleteEdgeConfig](docs/sdks/globalconfig/README.md#deleteedgeconfig) - Delete a Global Config
* [getEdgeConfigItems](docs/sdks/globalconfig/README.md#getedgeconfigitems) - Get Global Config items
* [patchEdgeConfigItems](docs/sdks/globalconfig/README.md#patchedgeconfigitems) - Update Global Config items in batch
* [getEdgeConfigSchema](docs/sdks/globalconfig/README.md#getedgeconfigschema) - Get Global Config schema
* [patchEdgeConfigSchema](docs/sdks/globalconfig/README.md#patchedgeconfigschema) - Update Global Config schema
* [deleteEdgeConfigSchema](docs/sdks/globalconfig/README.md#deleteedgeconfigschema) - Delete a Global Config's schema
* [getEdgeConfigItem](docs/sdks/globalconfig/README.md#getedgeconfigitem) - Get a Global Config item
* [getEdgeConfigTokens](docs/sdks/globalconfig/README.md#getedgeconfigtokens) - Get all tokens of a Global Config
* [deleteEdgeConfigTokens](docs/sdks/globalconfig/README.md#deleteedgeconfigtokens) - Delete one or more Global Config tokens
* [~~getEdgeConfigToken~~](docs/sdks/globalconfig/README.md#getedgeconfigtoken) - Deprecated: Use `GET /v1/global-config/:edgeConfigId/token` with the `x-vercel-global-config-token` header instead. Get Global Config token metadata :warning: **Deprecated**
* [createEdgeConfigToken](docs/sdks/globalconfig/README.md#createedgeconfigtoken) - Create a Global Config token
* [lookupEdgeConfigToken](docs/sdks/globalconfig/README.md#lookupedgeconfigtoken) - Look up a Global Config token
* [getEdgeConfigBackup](docs/sdks/globalconfig/README.md#getedgeconfigbackup) - Get Global Config backup
* [restoreEdgeConfigBackup](docs/sdks/globalconfig/README.md#restoreedgeconfigbackup) - Restore Global Config backup
* [getEdgeConfigBackups](docs/sdks/globalconfig/README.md#getedgeconfigbackups) - Get Global Config backups

### [Integrations](docs/sdks/integrations/README.md)

* [updateIntegrationDeploymentAction](docs/sdks/integrations/README.md#updateintegrationdeploymentaction) - Update deployment integration action
* [gitNamespaces](docs/sdks/integrations/README.md#gitnamespaces) - List git namespaces by provider
* [searchRepo](docs/sdks/integrations/README.md#searchrepo) - List git repositories linked to namespace by provider
* [mintIntegrationResourceToken](docs/sdks/integrations/README.md#mintintegrationresourcetoken) - Mint an integration resource token
* [getBillingPlans](docs/sdks/integrations/README.md#getbillingplans) - List integration billing plans
* [connectIntegrationResourceToProject](docs/sdks/integrations/README.md#connectintegrationresourcetoproject) - Connect integration resource to project
* [getConfigurations](docs/sdks/integrations/README.md#getconfigurations) - Get configurations for the authenticated user or team
* [resolveConfiguration](docs/sdks/integrations/README.md#resolveconfiguration) - Resolve the installation of an access token
* [getConfiguration](docs/sdks/integrations/README.md#getconfiguration) - Retrieve an integration configuration
* [deleteConfiguration](docs/sdks/integrations/README.md#deleteconfiguration) - Delete an integration configuration
* [getConfigurationProducts](docs/sdks/integrations/README.md#getconfigurationproducts) - List products for integration configuration
* [createIntegrationStoreDirect](docs/sdks/integrations/README.md#createintegrationstoredirect) - Create integration store (free and paid plans)

### [Kms](docs/sdks/kms/README.md)

* [signKmsMessage](docs/sdks/kms/README.md#signkmsmessage) - Sign a message
* [signKmsToken](docs/sdks/kms/README.md#signkmstoken) - Sign a token
* [listKmsIssuers](docs/sdks/kms/README.md#listkmsissuers) - List issuers
* [createKmsIssuer](docs/sdks/kms/README.md#createkmsissuer) - Create an issuer
* [createKmsSigningKey](docs/sdks/kms/README.md#createkmssigningkey) - Create a signing key
* [activateKmsSigningKey](docs/sdks/kms/README.md#activatekmssigningkey) - Activate a signing key
* [revokeKmsSigningKey](docs/sdks/kms/README.md#revokekmssigningkey) - Revoke a signing key
* [getKmsIssuer](docs/sdks/kms/README.md#getkmsissuer) - Get an issuer
* [updateKmsIssuer](docs/sdks/kms/README.md#updatekmsissuer) - Update an issuer
* [deleteKmsIssuer](docs/sdks/kms/README.md#deletekmsissuer) - Delete an issuer
* [createKmsIssuerPolicy](docs/sdks/kms/README.md#createkmsissuerpolicy) - Create an issuer policy
* [updateKmsIssuerPolicy](docs/sdks/kms/README.md#updatekmsissuerpolicy) - Update an issuer policy
* [deleteKmsIssuerPolicy](docs/sdks/kms/README.md#deletekmsissuerpolicy) - Delete an issuer policy

### [LogDrains](docs/sdks/logdrains/README.md)

* [getConfigurableLogDrain](docs/sdks/logdrains/README.md#getconfigurablelogdrain) - Retrieves a Configurable Log Drain (deprecated)
* [deleteConfigurableLogDrain](docs/sdks/logdrains/README.md#deleteconfigurablelogdrain) - Deletes a Configurable Log Drain (deprecated)
* [getAllLogDrains](docs/sdks/logdrains/README.md#getalllogdrains) - Retrieves a list of all the Log Drains (deprecated)
* [~~createConfigurableLogDrain~~](docs/sdks/logdrains/README.md#createconfigurablelogdrain) - Creates a Configurable Log Drain (deprecated) :warning: **Deprecated**
* [getIntegrationLogDrains](docs/sdks/logdrains/README.md#getintegrationlogdrains) - Retrieves a list of Integration log drains (deprecated)
* [createLogDrain](docs/sdks/logdrains/README.md#createlogdrain) - Creates a new Integration Log Drain (deprecated)
* [deleteIntegrationLogDrain](docs/sdks/logdrains/README.md#deleteintegrationlogdrain) - Deletes the Integration log drain with the provided `id` (deprecated)

### [Logs](docs/sdks/logs/README.md)

* [getRuntimeLogs](docs/sdks/logs/README.md#getruntimelogs) - Get logs for a deployment

### [Marketplace](docs/sdks/marketplace/README.md)

* [updateInstallation](docs/sdks/marketplace/README.md#updateinstallation) - Update Installation
* [getAccountInfo](docs/sdks/marketplace/README.md#getaccountinfo) - Get Account Information
* [getMember](docs/sdks/marketplace/README.md#getmember) - Get Member Information
* [rotateInstallationCredential](docs/sdks/marketplace/README.md#rotateinstallationcredential) - Rotate Installation Credential
* [revokeInstallationCredential](docs/sdks/marketplace/README.md#revokeinstallationcredential) - Revoke Installation Credential
* [createEvent](docs/sdks/marketplace/README.md#createevent) - Create Event
* [getIntegrationResources](docs/sdks/marketplace/README.md#getintegrationresources) - Get Integration Resources
* [getIntegrationResource](docs/sdks/marketplace/README.md#getintegrationresource) - Get Integration Resource
* [deleteIntegrationResource](docs/sdks/marketplace/README.md#deleteintegrationresource) - Delete Integration Resource
* [importResource](docs/sdks/marketplace/README.md#importresource) - Import Resource
* [updateResource](docs/sdks/marketplace/README.md#updateresource) - Update Resource
* [submitBillingData](docs/sdks/marketplace/README.md#submitbillingdata) - Submit Billing Data
* [submitInvoice](docs/sdks/marketplace/README.md#submitinvoice) - Submit Invoice
* [finalizeInstallation](docs/sdks/marketplace/README.md#finalizeinstallation) - Finalize Installation
* [getInvoice](docs/sdks/marketplace/README.md#getinvoice) - Get Invoice
* [updateInvoice](docs/sdks/marketplace/README.md#updateinvoice) - Invoice Actions
* [submitPrepaymentBalances](docs/sdks/marketplace/README.md#submitprepaymentbalances) - Submit Prepayment Balances
* [~~updateResourceSecrets~~](docs/sdks/marketplace/README.md#updateresourcesecrets) - Deprecated: true. Update Resource Secrets (Deprecated) :warning: **Deprecated**
* [updateResourceSecretsById](docs/sdks/marketplace/README.md#updateresourcesecretsbyid) - Update Resource Secrets
* [exchangeSsoToken](docs/sdks/marketplace/README.md#exchangessotoken) - SSO Token Exchange
* [createInstallationIntegrationConfiguration](docs/sdks/marketplace/README.md#createinstallationintegrationconfiguration) - Create one or multiple experimentation items
* [updateInstallationIntegrationConfiguration](docs/sdks/marketplace/README.md#updateinstallationintegrationconfiguration) - Patch an existing experimentation item
* [deleteInstallationIntegrationConfiguration](docs/sdks/marketplace/README.md#deleteinstallationintegrationconfiguration) - Delete an existing experimentation item
* [headInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfig](docs/sdks/marketplace/README.md#headinstallationsbyintegrationconfigurationidresourcesbyresourceidexperimentationglobalconfig) - Get the data of a user-provided Global Config
* [getInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfig](docs/sdks/marketplace/README.md#getinstallationsbyintegrationconfigurationidresourcesbyresourceidexperimentationglobalconfig) - Get the data of a user-provided Global Config
* [replaceInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfig](docs/sdks/marketplace/README.md#replaceinstallationsbyintegrationconfigurationidresourcesbyresourceidexperimentationglobalconfig) - Push data into a user-provided Global Config

### [Microfrontends](docs/sdks/microfrontends/README.md)

* [getMicrofrontendsGroups](docs/sdks/microfrontends/README.md#getmicrofrontendsgroups) - List microfrontends groups
* [getMicrofrontendsInGroup](docs/sdks/microfrontends/README.md#getmicrofrontendsingroup) - List projects in a microfrontends group
* [getMicrofrontendsConfig](docs/sdks/microfrontends/README.md#getmicrofrontendsconfig) - Get microfrontends config for a deployment
* [getMicrofrontendsConfigForProject](docs/sdks/microfrontends/README.md#getmicrofrontendsconfigforproject) - Get microfrontends config for a project
* [createMicrofrontendsGroupWithApplications](docs/sdks/microfrontends/README.md#createmicrofrontendsgroupwithapplications) - Create a microfrontends group with applications

### [Networking](docs/sdks/networking/README.md)

* [listNetworks](docs/sdks/networking/README.md#listnetworks) - List Secure Compute networks
* [createNetwork](docs/sdks/networking/README.md#createnetwork) - Create a Secure Compute network
* [deleteNetwork](docs/sdks/networking/README.md#deletenetwork) - Delete a Secure Compute network
* [updateNetwork](docs/sdks/networking/README.md#updatenetwork) - Update a Secure Compute network
* [readNetwork](docs/sdks/networking/README.md#readnetwork) - Read a Secure Compute network
* [createPrivateLinkEndpoint](docs/sdks/networking/README.md#createprivatelinkendpoint) - Create a PrivateLink endpoint
* [listPrivateLinkEndpoints](docs/sdks/networking/README.md#listprivatelinkendpoints) - List PrivateLink endpoints
* [readPrivateLinkEndpoint](docs/sdks/networking/README.md#readprivatelinkendpoint) - Read a PrivateLink endpoint
* [deletePrivateLinkEndpoint](docs/sdks/networking/README.md#deleteprivatelinkendpoint) - Delete a PrivateLink endpoint
* [updatePrivateLinkEndpoint](docs/sdks/networking/README.md#updateprivatelinkendpoint) - Update a PrivateLink endpoint
* [createPrivateLinkNetworkEndpoint](docs/sdks/networking/README.md#createprivatelinknetworkendpoint) - Create a Secure Compute network PrivateLink endpoint
* [listPrivateLinkNetworkEndpoints](docs/sdks/networking/README.md#listprivatelinknetworkendpoints) - List Secure Compute network PrivateLink endpoints
* [readPrivateLinkNetworkEndpoint](docs/sdks/networking/README.md#readprivatelinknetworkendpoint) - Read a Secure Compute network PrivateLink endpoint
* [updatePrivateLinkNetworkEndpoint](docs/sdks/networking/README.md#updateprivatelinknetworkendpoint) - Update a Secure Compute network PrivateLink endpoint
* [deletePrivateLinkNetworkEndpoint](docs/sdks/networking/README.md#deleteprivatelinknetworkendpoint) - Delete a Secure Compute network PrivateLink endpoint
* [updateStaticIps](docs/sdks/networking/README.md#updatestaticips) - Configures Static IPs for a project

### [Observability](docs/sdks/observability/README.md)

* [listObservabilityMetrics](docs/sdks/observability/README.md#listobservabilitymetrics) - List metrics
* [queryObservabilityMetrics](docs/sdks/observability/README.md#queryobservabilitymetrics) - Query metrics
* [listObservabilityMetricAttributes](docs/sdks/observability/README.md#listobservabilitymetricattributes) - List custom metric attributes
* [getObservabilityMetricMetadata](docs/sdks/observability/README.md#getobservabilitymetricmetadata) - Get custom metric metadata
* [updateObservabilityMetricMetadata](docs/sdks/observability/README.md#updateobservabilitymetricmetadata) - Set custom metric metadata
* [deleteObservabilityMetricMetadata](docs/sdks/observability/README.md#deleteobservabilitymetricmetadata) - Delete custom metric metadata
* [getObservabilityConfigurationProjects](docs/sdks/observability/README.md#getobservabilityconfigurationprojects) - Lists disabled Observability Plus projects
* [updateObservabilityConfigurationProject](docs/sdks/observability/README.md#updateobservabilityconfigurationproject) - Updates a disabled Observability Plus project setting
* [~~createObservabilityQuery~~](docs/sdks/observability/README.md#createobservabilityquery) - Deprecated: Use POST /v1/observability/metrics instead. Query observability metrics :warning: **Deprecated**
* [~~getObservabilitySchema~~](docs/sdks/observability/README.md#getobservabilityschema) - Deprecated: Use GET /v1/observability/metrics/schema instead. List observability metrics schema :warning: **Deprecated**
* [~~getObservabilitySchemaByMetricId~~](docs/sdks/observability/README.md#getobservabilityschemabymetricid) - Deprecated: Use GET /v1/observability/metrics/schema instead. Get observability metric schema detail :warning: **Deprecated**

### [Organizations](docs/sdks/organizations/README.md)

* [createOrganization](docs/sdks/organizations/README.md#createorganization) - Create an Organization
* [listOrganizations](docs/sdks/organizations/README.md#listorganizations) - List Organizations
* [getOrganization](docs/sdks/organizations/README.md#getorganization) - Get an Organization
* [updateOrganization](docs/sdks/organizations/README.md#updateorganization) - Update an Organization
* [listOrganizationTeams](docs/sdks/organizations/README.md#listorganizationteams) - List Organization Teams
* [removeOrganizationTeam](docs/sdks/organizations/README.md#removeorganizationteam) - Delete Team from Organization
* [putOrganizationTeamDsync](docs/sdks/organizations/README.md#putorganizationteamdsync) - Update Organization Team Directory Sync Mode
* [listOrganizationDsyncGroups](docs/sdks/organizations/README.md#listorganizationdsyncgroups) - List Organization Directory Sync Groups
* [putOrganizationDsyncGroup](docs/sdks/organizations/README.md#putorganizationdsyncgroup) - Create or Replace Organization Directory Sync Group Configuration
* [deleteOrganizationDsyncGroup](docs/sdks/organizations/README.md#deleteorganizationdsyncgroup) - Delete Organization Directory Sync Group Configuration
* [getOrganizationDsyncGroup](docs/sdks/organizations/README.md#getorganizationdsyncgroup) - Get Organization Directory Sync Group

### [Perimeters](docs/sdks/perimeters/README.md)

* [createPerimeter](docs/sdks/perimeters/README.md#createperimeter) - Create a perimeter
* [listPerimeters](docs/sdks/perimeters/README.md#listperimeters) - List perimeters
* [rollbackPerimeter](docs/sdks/perimeters/README.md#rollbackperimeter) - Roll back a perimeter
* [renamePerimeter](docs/sdks/perimeters/README.md#renameperimeter) - Rename a perimeter
* [getPerimeter](docs/sdks/perimeters/README.md#getperimeter) - Get a perimeter
* [putPerimeter](docs/sdks/perimeters/README.md#putperimeter) - Replace a perimeter
* [deletePerimeter](docs/sdks/perimeters/README.md#deleteperimeter) - Delete a perimeter
* [listPerimeterVersions](docs/sdks/perimeters/README.md#listperimeterversions) - List perimeter versions
* [getPerimeterVersion](docs/sdks/perimeters/README.md#getperimeterversion) - Get a perimeter version

### [ProjectRoutes](docs/sdks/projectroutes/README.md)

* [getRoutes](docs/sdks/projectroutes/README.md#getroutes) - Get project routing rules
* [stageRoutes](docs/sdks/projectroutes/README.md#stageroutes) - Stage routing rules
* [addRoute](docs/sdks/projectroutes/README.md#addroute) - Add a routing rule
* [deleteRoutes](docs/sdks/projectroutes/README.md#deleteroutes) - Delete routing rules
* [editRoute](docs/sdks/projectroutes/README.md#editroute) - Edit a routing rule
* [generateRoute](docs/sdks/projectroutes/README.md#generateroute) - Generate a routing rule from natural language
* [getRouteVersions](docs/sdks/projectroutes/README.md#getrouteversions) - Get routing rule version history
* [updateRouteVersions](docs/sdks/projectroutes/README.md#updaterouteversions) - Promote, restore, or discard a routing rule version

### [ProjectMembers](docs/sdks/projectmembers/README.md)

* [getProjectMembers](docs/sdks/projectmembers/README.md#getprojectmembers) - List project members
* [addProjectMember](docs/sdks/projectmembers/README.md#addprojectmember) - Adds a new member to a project.
* [removeProjectMember](docs/sdks/projectmembers/README.md#removeprojectmember) - Remove a Project Member

### [Projects](docs/sdks/projects/README.md)

* [getProjects](docs/sdks/projects/README.md#getprojects) - Retrieve a list of projects
* [getProjectTrace](docs/sdks/projects/README.md#getprojecttrace) - Get a project trace by request ID
* [createProject](docs/sdks/projects/README.md#createproject) - Create a new project
* [getProjectToken](docs/sdks/projects/README.md#getprojecttoken) - Generate a project OIDC token
* [createTraceSession](docs/sdks/projects/README.md#createtracesession) - Create a trace session token for a deployment
* [getProject](docs/sdks/projects/README.md#getproject) - Find a project by id or name
* [updateProject](docs/sdks/projects/README.md#updateproject) - Update an existing project
* [deleteProject](docs/sdks/projects/README.md#deleteproject) - Delete a Project
* [uploadProjectAvatar](docs/sdks/projects/README.md#uploadprojectavatar) - Upload a project avatar
* [deleteProjectAvatar](docs/sdks/projects/README.md#deleteprojectavatar) - Delete a project avatar
* [getProjectDomains](docs/sdks/projects/README.md#getprojectdomains) - Retrieve project domains by project by id or name
* [getProjectDomain](docs/sdks/projects/README.md#getprojectdomain) - Get a project domain
* [updateProjectDomain](docs/sdks/projects/README.md#updateprojectdomain) - Update a project domain
* [removeProjectDomain](docs/sdks/projects/README.md#removeprojectdomain) - Remove a domain from a project
* [addProjectDomain](docs/sdks/projects/README.md#addprojectdomain) - Add a domain to a project
* [moveProjectDomain](docs/sdks/projects/README.md#moveprojectdomain) - Move a project domain
* [verifyProjectDomain](docs/sdks/projects/README.md#verifyprojectdomain) - Verify project domain
* [filterProjectEnvs](docs/sdks/projects/README.md#filterprojectenvs) - Retrieve the environment variables of a project by id or name
* [createProjectEnv](docs/sdks/projects/README.md#createprojectenv) - Create one or more environment variables
* [getProjectEnv](docs/sdks/projects/README.md#getprojectenv) - Retrieve the decrypted value of an environment variable of a project by id
* [removeProjectEnv](docs/sdks/projects/README.md#removeprojectenv) - Remove an environment variable
* [editProjectEnv](docs/sdks/projects/README.md#editprojectenv) - Edit an environment variable
* [batchRemoveProjectEnv](docs/sdks/projects/README.md#batchremoveprojectenv) - Batch remove environment variables
* [createProjectTransferRequest](docs/sdks/projects/README.md#createprojecttransferrequest) - Create project transfer request
* [acceptProjectTransferRequest](docs/sdks/projects/README.md#acceptprojecttransferrequest) - Accept project transfer request
* [updateProjectProtectionBypass](docs/sdks/projects/README.md#updateprojectprotectionbypass) - Update Protection Bypass for Automation
* [getProjectTrustedSources](docs/sdks/projects/README.md#getprojecttrustedsources) - Get Trusted Sources
* [updateProjectTrustedSources](docs/sdks/projects/README.md#updateprojecttrustedsources) - Update Trusted Sources
* [requestRollback](docs/sdks/projects/README.md#requestrollback) - Point production traffic to a previous production deployment by ID
* [updateProjectsByProjectIdRollbackByDeploymentIdUpdateDescription](docs/sdks/projects/README.md#updateprojectsbyprojectidrollbackbydeploymentidupdatedescription) - Updates the description for a rollback
* [updateMicrofrontends](docs/sdks/projects/README.md#updatemicrofrontends) - Update the microfrontends settings
* [requestPromote](docs/sdks/projects/README.md#requestpromote) - Point production traffic to a given deployment
* [listPromoteAliases](docs/sdks/projects/README.md#listpromotealiases) - Gets a list of aliases with status for the current promote
* [pauseProject](docs/sdks/projects/README.md#pauseproject) - Pause a project
* [unpauseProject](docs/sdks/projects/README.md#unpauseproject) - Unpause a project

### [RollingRelease](docs/sdks/rollingrelease/README.md)

* [getRollingReleaseBillingStatus](docs/sdks/rollingrelease/README.md#getrollingreleasebillingstatus) - Get rolling release billing status
* [getRollingReleaseConfig](docs/sdks/rollingrelease/README.md#getrollingreleaseconfig) - Get rolling release configuration
* [deleteRollingReleaseConfig](docs/sdks/rollingrelease/README.md#deleterollingreleaseconfig) - Delete rolling release configuration
* [updateRollingReleaseConfig](docs/sdks/rollingrelease/README.md#updaterollingreleaseconfig) - Update the rolling release settings for the project
* [getRollingReleaseV2](docs/sdks/rollingrelease/README.md#getrollingreleasev2) - Get the rolling release for a project
* [getRollingReleaseHealthChecks](docs/sdks/rollingrelease/README.md#getrollingreleasehealthchecks) - List the health checks of a rolling release stage
* [getRollingRelease](docs/sdks/rollingrelease/README.md#getrollingrelease) - Get the active rolling release information for a project
* [approveRollingReleaseStage](docs/sdks/rollingrelease/README.md#approverollingreleasestage) - Update the active rolling release to the next stage for a project
* [startRollingRelease](docs/sdks/rollingrelease/README.md#startrollingrelease) - Start a rolling release for the project
* [completeRollingRelease](docs/sdks/rollingrelease/README.md#completerollingrelease) - Complete the rolling release for the project

### [Sandboxes](docs/sdks/sandboxes/README.md)

* [listNamedSandboxes](docs/sdks/sandboxes/README.md#listnamedsandboxes) - List sandboxes
* [~~listDrives~~](docs/sdks/sandboxes/README.md#listdrives) - Deprecated: Use GET /v1/drives. Requires the read:drive app scope instead of read:sandbox, and drive:list instead of vercelRun:read. List drives :warning: **Deprecated**
* [~~getDrive~~](docs/sdks/sandboxes/README.md#getdrive) - Deprecated: Use GET /v1/drives/:nameOrId. Requires the read:drive app scope instead of read:sandbox, and drive:read instead of vercelRun:read. Get a drive :warning: **Deprecated**
* [~~deleteDrive~~](docs/sdks/sandboxes/README.md#deletedrive) - Deprecated: Use DELETE /v1/drives/:nameOrId. Requires the read-write:drive app scope instead of read-write:sandbox, and drive:delete instead of vercelRun:delete.
Emits drive-deleted activity events instead of sandbox-drive-deleted. Delete a drive :warning: **Deprecated**
* [~~getOrCreateDrive~~](docs/sdks/sandboxes/README.md#getorcreatedrive) - Deprecated: Use POST /v1/drives/:name. Requires the read-write:drive app scope instead of read-write:sandbox, and drive:create instead of vercelRun:create.
Emits drive-created activity events instead of sandbox-drive-created. Get or create a drive :warning: **Deprecated**
* [~~forkDrive~~](docs/sdks/sandboxes/README.md#forkdrive) - Deprecated: Use POST /v1/drives/:name/fork. Requires the read-write:drive app scope instead of read-write:sandbox, and drive:read and drive:create instead of vercelRun:read and vercelRun:create.
Emits drive-created activity events instead of sandbox-drive-created. Fork a drive :warning: **Deprecated**
* [listSessionSnapshots](docs/sdks/sandboxes/README.md#listsessionsnapshots) - List snapshots
* [getSessionSnapshot](docs/sdks/sandboxes/README.md#getsessionsnapshot) - Get a snapshot
* [deleteSessionSnapshot](docs/sdks/sandboxes/README.md#deletesessionsnapshot) - Delete a snapshot
* [listSessions](docs/sdks/sandboxes/README.md#listsessions) - List sessions
* [getSession](docs/sdks/sandboxes/README.md#getsession) - Get a session
* [getNamedSandbox](docs/sdks/sandboxes/README.md#getnamedsandbox) - Get a named sandbox
* [deleteSandbox](docs/sdks/sandboxes/README.md#deletesandbox) - Delete a sandbox
* [listSessionCommands](docs/sdks/sandboxes/README.md#listsessioncommands) - List commands
* [getSessionCommand](docs/sdks/sandboxes/README.md#getsessioncommand) - Get a command
* [killSessionCommand](docs/sdks/sandboxes/README.md#killsessioncommand) - Kill a command
* [writeSessionCommandStdin](docs/sdks/sandboxes/README.md#writesessioncommandstdin) - Write to command stdin
* [stopSession](docs/sdks/sandboxes/README.md#stopsession) - Stop a session
* [extendSessionTimeout](docs/sdks/sandboxes/README.md#extendsessiontimeout) - Extend session timeout
* [updateSessionNetworkPolicy](docs/sdks/sandboxes/README.md#updatesessionnetworkpolicy) - Update network policy
* [readSessionFile](docs/sdks/sandboxes/README.md#readsessionfile) - Read a file
* [createSessionDirectory](docs/sdks/sandboxes/README.md#createsessiondirectory) - Create a directory
* [writeSessionFiles](docs/sdks/sandboxes/README.md#writesessionfiles) - Write files
* [createSandboxesSessionsBySessionIdSnapshotV2](docs/sdks/sandboxes/README.md#createsandboxessessionsbysessionidsnapshotv2) - Create a snapshot
* [createSandboxesSessionsBySessionIdSnapshotV3](docs/sdks/sandboxes/README.md#createsandboxessessionsbysessionidsnapshotv3) - Create a snapshot

### [Security](docs/sdks/security/README.md)

* [updateAttackChallengeMode](docs/sdks/security/README.md#updateattackchallengemode) - Update Attack Challenge mode
* [getSecurityFirewallConfig](docs/sdks/security/README.md#getsecurityfirewallconfig) - Returns activated WAF config
* [putFirewallConfig](docs/sdks/security/README.md#putfirewallconfig) - Put Firewall Configuration
* [updateFirewallConfig](docs/sdks/security/README.md#updatefirewallconfig) - Update Firewall Configuration
* [getFirewallConfig](docs/sdks/security/README.md#getfirewallconfig) - Read Firewall Configuration
* [deleteSecurityFirewallConfigByConfigVersion](docs/sdks/security/README.md#deletesecurityfirewallconfigbyconfigversion) - Returns activated WAF config
* [listTeamFirewallConfigs](docs/sdks/security/README.md#listteamfirewallconfigs) - Read Team Firewall Configuration
* [updateTeamFirewallConfig](docs/sdks/security/README.md#updateteamfirewallconfig) - Update Team Firewall Configuration
* [getTeamFirewallConfigProjects](docs/sdks/security/README.md#getteamfirewallconfigprojects) - Read Project Firewall Configurations for a Team
* [getTeamFirewallConfig](docs/sdks/security/README.md#getteamfirewallconfig) - Read Team Firewall Configuration Version
* [modifyTeamFirewallConfigDraft](docs/sdks/security/README.md#modifyteamfirewallconfigdraft) - Modify Team Firewall Draft Configuration
* [deleteTeamFirewallConfig](docs/sdks/security/README.md#deleteteamfirewallconfig) - Delete Team Firewall Configuration Version
* [activateTeamFirewallConfig](docs/sdks/security/README.md#activateteamfirewallconfig) - Activate Team Firewall Configuration
* [createSecurityFirewallConfigByConfigVersionActivate](docs/sdks/security/README.md#createsecurityfirewallconfigbyconfigversionactivate) - Returns activated WAF config
* [getActiveAttackStatus](docs/sdks/security/README.md#getactiveattackstatus) - Read active attack data
* [getBypassIp](docs/sdks/security/README.md#getbypassip) - Read System Bypass
* [addBypassIp](docs/sdks/security/README.md#addbypassip) - Create System Bypass Rule
* [removeBypassIp](docs/sdks/security/README.md#removebypassip) - Remove System Bypass Rule
* [getSecurityFirewallEvents](docs/sdks/security/README.md#getsecurityfirewallevents) - Read Firewall Actions by Project
* [getSecurityFirewallEventsSummary](docs/sdks/security/README.md#getsecurityfirewalleventssummary) - Read Firewall Actions Summary by Project
* [generateFirewallRule](docs/sdks/security/README.md#generatefirewallrule) - Generate a firewall rule from natural language
* [getPageIntegrityConfig](docs/sdks/security/README.md#getpageintegrityconfig) - Read Page Integrity Config
* [putPageIntegrityConfig](docs/sdks/security/README.md#putpageintegrityconfig) - Update Page Integrity Config
* [getPageIntegrityScriptSrcPreview](docs/sdks/security/README.md#getpageintegrityscriptsrcpreview) - Preview Page Integrity Enforced CSP
* [clearPageIntegrityInventory](docs/sdks/security/README.md#clearpageintegrityinventory) - Clear Page Integrity Inventory
* [deletePageIntegrityResource](docs/sdks/security/README.md#deletepageintegrityresource) - Delete Page Integrity Resource
* [listPageIntegrityItems](docs/sdks/security/README.md#listpageintegrityitems) - List Page Integrity Inventory Items
* [listSuggestedConnectSrcPatterns](docs/sdks/security/README.md#listsuggestedconnectsrcpatterns) - List Suggested Connect-Src Patterns
* [listSuggestedScriptApprovalPatterns](docs/sdks/security/README.md#listsuggestedscriptapprovalpatterns) - List Suggested Script Approval Patterns
* [approvePageIntegrityItem](docs/sdks/security/README.md#approvepageintegrityitem) - Approve Page Integrity Inventory Item
* [rejectPageIntegrityItem](docs/sdks/security/README.md#rejectpageintegrityitem) - Reject Page Integrity Inventory Item
* [batchApprovePageIntegrityItems](docs/sdks/security/README.md#batchapprovepageintegrityitems) - Batch Approve Page Integrity Inventory Items
* [batchRejectPageIntegrityItems](docs/sdks/security/README.md#batchrejectpageintegrityitems) - Batch Reject Page Integrity Inventory Items
* [batchDeletePageIntegrityItems](docs/sdks/security/README.md#batchdeletepageintegrityitems) - Batch Delete Page Integrity Inventory Items

### [StaticIps](docs/sdks/staticips/README.md)

* [updateStaticIps](docs/sdks/staticips/README.md#updatestaticips) - Configures Static IPs for a project

### [Storage](docs/sdks/storage/README.md)

* [getStorageStoresById](docs/sdks/storage/README.md#getstoragestoresbyid) - Get a store
* [createStorageStoresBlob](docs/sdks/storage/README.md#createstoragestoresblob) - Create a Blob store
* [deleteStorageStoresBlobById](docs/sdks/storage/README.md#deletestoragestoresblobbyid) - Delete a Blob store

### [Teams](docs/sdks/teams/README.md)

* [getTeamMembers](docs/sdks/teams/README.md#getteammembers) - List team members
* [inviteUserToTeam](docs/sdks/teams/README.md#inviteusertoteam) - Invite a user
* [requestAccessToTeam](docs/sdks/teams/README.md#requestaccesstoteam) - Request access to a team
* [getTeamAccessRequest](docs/sdks/teams/README.md#getteamaccessrequest) - Get access request status
* [joinTeam](docs/sdks/teams/README.md#jointeam) - Join a team
* [updateTeamMember](docs/sdks/teams/README.md#updateteammember) - Update a Team Member
* [removeTeamMember](docs/sdks/teams/README.md#removeteammember) - Remove a Team Member
* [getTeam](docs/sdks/teams/README.md#getteam) - Get a Team
* [patchTeam](docs/sdks/teams/README.md#patchteam) - Update a Team
* [getTeams](docs/sdks/teams/README.md#getteams) - List all teams
* [createTeam](docs/sdks/teams/README.md#createteam) - Create a Team
* [postTeamDsyncRoles](docs/sdks/teams/README.md#postteamdsyncroles) - Update Team Directory Sync Role Mappings
* [deleteTeam](docs/sdks/teams/README.md#deleteteam) - Delete a Team
* [deleteTeamInviteCode](docs/sdks/teams/README.md#deleteteaminvitecode) - Delete a Team invite code
* [updateMicrofrontendsGroup](docs/sdks/teams/README.md#updatemicrofrontendsgroup) - Update a microfrontends group
* [deleteMicrofrontendsGroup](docs/sdks/teams/README.md#deletemicrofrontendsgroup) - Delete a microfrontends group

### [User](docs/sdks/user/README.md)

* [listUserEvents](docs/sdks/user/README.md#listuserevents) - List User Events
* [listEventTypes](docs/sdks/user/README.md#listeventtypes) - List Event Types
* [getAuthUser](docs/sdks/user/README.md#getauthuser) - Get the User
* [requestDelete](docs/sdks/user/README.md#requestdelete) - Delete User Account

### [Vcr](docs/sdks/vcr/README.md)

* [createRepository](docs/sdks/vcr/README.md#createrepository) - Create a repository
* [listRepositories](docs/sdks/vcr/README.md#listrepositories) - List repositories
* [getRepository](docs/sdks/vcr/README.md#getrepository) - Get a repository
* [deleteRepository](docs/sdks/vcr/README.md#deleterepository) - Delete a repository
* [listRepositoryImages](docs/sdks/vcr/README.md#listrepositoryimages) - List repository images
* [addRepositoryPermission](docs/sdks/vcr/README.md#addrepositorypermission) - Add a repository permission
* [removeRepositoryPermission](docs/sdks/vcr/README.md#removerepositorypermission) - Remove a repository permission
* [listRepositoryPermissions](docs/sdks/vcr/README.md#listrepositorypermissions) - List repository permissions
* [clearRepositoryPermissions](docs/sdks/vcr/README.md#clearrepositorypermissions) - Clear all repository permissions
* [listRepositoryTags](docs/sdks/vcr/README.md#listrepositorytags) - List repository tags
* [getRepositoryTag](docs/sdks/vcr/README.md#getrepositorytag) - Get a repository tag
* [getRepositoryImage](docs/sdks/vcr/README.md#getrepositoryimage) - Get a repository image
* [deleteRepositoryImage](docs/sdks/vcr/README.md#deleterepositoryimage) - Delete a repository image
* [getRoot](docs/sdks/vcr/README.md#getroot) - Check registry API version support
* [headByTeamSlugByProjectSlugByRepositoryNameBlobsByDigest](docs/sdks/vcr/README.md#headbyteamslugbyprojectslugbyrepositorynameblobsbydigest) - Check if a blob exists
* [getByTeamSlugByProjectSlugByRepositoryNameBlobsByDigest](docs/sdks/vcr/README.md#getbyteamslugbyprojectslugbyrepositorynameblobsbydigest) - Download a blob
* [deleteByTeamSlugByProjectSlugByRepositoryNameBlobsByDigest](docs/sdks/vcr/README.md#deletebyteamslugbyprojectslugbyrepositorynameblobsbydigest) - Delete a blob
* [getByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuid](docs/sdks/vcr/README.md#getbyteamslugbyprojectslugbyrepositorynameblobsuploadsbyuuid) - Get blob upload status
* [deleteByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuid](docs/sdks/vcr/README.md#deletebyteamslugbyprojectslugbyrepositorynameblobsuploadsbyuuid) - Cancel a blob upload
* [updateByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuid](docs/sdks/vcr/README.md#updatebyteamslugbyprojectslugbyrepositorynameblobsuploadsbyuuid) - Upload a blob chunk
* [replaceByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuid](docs/sdks/vcr/README.md#replacebyteamslugbyprojectslugbyrepositorynameblobsuploadsbyuuid) - Complete a blob upload
* [createByTeamSlugByProjectSlugByRepositoryNameBlobsUploads](docs/sdks/vcr/README.md#createbyteamslugbyprojectslugbyrepositorynameblobsuploads) - Start a blob upload
* [replaceByTeamSlugByProjectSlugByRepositoryNameManifestsByReference](docs/sdks/vcr/README.md#replacebyteamslugbyprojectslugbyrepositorynamemanifestsbyreference) - Push an image manifest
* [headByTeamSlugByProjectSlugByRepositoryNameManifestsByReference](docs/sdks/vcr/README.md#headbyteamslugbyprojectslugbyrepositorynamemanifestsbyreference) - Check if a manifest exists
* [getByTeamSlugByProjectSlugByRepositoryNameManifestsByReference](docs/sdks/vcr/README.md#getbyteamslugbyprojectslugbyrepositorynamemanifestsbyreference) - Pull an image manifest
* [deleteByTeamSlugByProjectSlugByRepositoryNameManifestsByReference](docs/sdks/vcr/README.md#deletebyteamslugbyprojectslugbyrepositorynamemanifestsbyreference) - Delete an image manifest
* [getByTeamSlugByProjectSlugByRepositoryNameTagsList](docs/sdks/vcr/README.md#getbyteamslugbyprojectslugbyrepositorynametagslist) - List image tags

### [VercelCi](docs/sdks/vercelci/README.md)

* [getVercelCiRepositorySettings](docs/sdks/vercelci/README.md#getvercelcirepositorysettings) - Get Vercel CI settings for a connected repository
* [updateVercelCiRepositorySettings](docs/sdks/vercelci/README.md#updatevercelcirepositorysettings) - Enable or disable Vercel CI for a connected repository
* [listVercelCiInvocations](docs/sdks/vercelci/README.md#listvercelciinvocations) - List invocations for a team, optionally filtered by repository and invocation metadata
* [listVercelCiBranches](docs/sdks/vercelci/README.md#listvercelcibranches) - List Vercel CI branch suggestions for a team
* [createVercelCiTaskAnalysis](docs/sdks/vercelci/README.md#createvercelcitaskanalysis) - Start an asynchronous Vercel CI task analysis
* [getVercelCiTaskAnalysis](docs/sdks/vercelci/README.md#getvercelcitaskanalysis) - Get the current status of a Vercel CI task analysis
* [createVercelCiTaskConfigurationPullRequest](docs/sdks/vercelci/README.md#createvercelcitaskconfigurationpullrequest) - Create a GitHub pull request that adds Vercel CI tags for the completed analysis
* [listVercelCiTaskAnalysisTasks](docs/sdks/vercelci/README.md#listvercelcitaskanalysistasks) - List discovered tasks for a completed Vercel CI task analysis
* [listVercelCiInvocationAttempts](docs/sdks/vercelci/README.md#listvercelciinvocationattempts) - List all attempts for an invocation
* [getVercelCiInvocationTree](docs/sdks/vercelci/README.md#getvercelciinvocationtree) - Get an invocation with its jobs and tasks
* [getVercelCiInvocation](docs/sdks/vercelci/README.md#getvercelciinvocation) - Get a specific invocation attempt
* [retryVercelCiInvocation](docs/sdks/vercelci/README.md#retryvercelciinvocation) - Retry a terminal Vercel CI invocation attempt
* [cancelVercelCiInvocation](docs/sdks/vercelci/README.md#cancelvercelciinvocation) - Cancel an in-progress Vercel CI invocation attempt
* [stopVercelCiInvocation](docs/sdks/vercelci/README.md#stopvercelciinvocation) - Stop an in-progress Vercel CI invocation attempt
* [listVercelCiJobDefinitions](docs/sdks/vercelci/README.md#listvercelcijobdefinitions) - List job definitions for an invocation attempt
* [getVercelCiJobDefinition](docs/sdks/vercelci/README.md#getvercelcijobdefinition) - Get a specific job definition
* [listVercelCiJobRuns](docs/sdks/vercelci/README.md#listvercelcijobruns) - List all runs for a job definition
* [getVercelCiJobRun](docs/sdks/vercelci/README.md#getvercelcijobrun) - Get a specific job run attempt
* [listVercelCiTaskDefinitions](docs/sdks/vercelci/README.md#listvercelcitaskdefinitions) - List all task definitions for a job run
* [listVercelCiTaskRuns](docs/sdks/vercelci/README.md#listvercelcitaskruns) - List task runs for a job run
* [getVercelCiInvocationLogs](docs/sdks/vercelci/README.md#getvercelciinvocationlogs) - Get log lines for an invocation attempt
* [getVercelCiTaskLogs](docs/sdks/vercelci/README.md#getvercelcitasklogs) - Get log lines for the tasks of an invocation attempt
* [searchVercelCiLogs](docs/sdks/vercelci/README.md#searchvercelcilogs) - Search the setup and task logs of several invocation attempts
* [getVercelCiJobRunLogs](docs/sdks/vercelci/README.md#getvercelcijobrunlogs) - Get log lines for a specific job run attempt
* [getVercelCiTaskRunLogs](docs/sdks/vercelci/README.md#getvercelcitaskrunlogs) - Get log lines for a specific task run attempt

### [WebAnalytics](docs/sdks/webanalytics/README.md)

* [aggregatePageviews](docs/sdks/webanalytics/README.md#aggregatepageviews) - Aggregates page views
* [aggregateEvents](docs/sdks/webanalytics/README.md#aggregateevents) - Aggregates custom events
* [countPageviews](docs/sdks/webanalytics/README.md#countpageviews) - Counts page views
* [countEvents](docs/sdks/webanalytics/README.md#countevents) - Counts custom events

### [Webhooks](docs/sdks/webhooks/README.md)

* [createWebhook](docs/sdks/webhooks/README.md#createwebhook) - Creates a webhook
* [getWebhooks](docs/sdks/webhooks/README.md#getwebhooks) - Get a list of webhooks
* [getWebhook](docs/sdks/webhooks/README.md#getwebhook) - Get a webhook
* [deleteWebhook](docs/sdks/webhooks/README.md#deletewebhook) - Deletes a webhook

</details>
<!-- End Available Resources and Operations [operations] -->

<!-- Start Standalone functions [standalone-funcs] -->
## Standalone functions

All the methods listed above are available as standalone functions. These
functions are ideal for use in applications running in the browser, serverless
runtimes or other environments where application bundle size is a primary
concern. When using a bundler to build your application, all unused
functionality will be either excluded from the final bundle or tree-shaken away.

To read more about standalone functions, check [FUNCTIONS.md](./FUNCTIONS.md).

<details>

<summary>Available standalone functions</summary>

- [`accessGroupsCreateAccessGroup`](docs/sdks/accessgroups/README.md#createaccessgroup) - Creates an access group
- [`accessGroupsCreateAccessGroupProject`](docs/sdks/accessgroups/README.md#createaccessgroupproject) - Create an access group project
- [`accessGroupsDeleteAccessGroup`](docs/sdks/accessgroups/README.md#deleteaccessgroup) - Deletes an access group
- [`accessGroupsDeleteAccessGroupProject`](docs/sdks/accessgroups/README.md#deleteaccessgroupproject) - Delete an access group project
- [`accessGroupsListAccessGroupMembers`](docs/sdks/accessgroups/README.md#listaccessgroupmembers) - List members of an access group
- [`accessGroupsListAccessGroupProjects`](docs/sdks/accessgroups/README.md#listaccessgroupprojects) - List projects of an access group
- [`accessGroupsListAccessGroups`](docs/sdks/accessgroups/README.md#listaccessgroups) - List access groups for a team, project or member
- [`accessGroupsReadAccessGroup`](docs/sdks/accessgroups/README.md#readaccessgroup) - Reads an access group
- [`accessGroupsReadAccessGroupProject`](docs/sdks/accessgroups/README.md#readaccessgroupproject) - Reads an access group project
- [`accessGroupsUpdateAccessGroup`](docs/sdks/accessgroups/README.md#updateaccessgroup) - Update an access group
- [`accessGroupsUpdateAccessGroupProject`](docs/sdks/accessgroups/README.md#updateaccessgroupproject) - Update an access group project
- [`aiGatewayArchiveAiGatewayBudget`](docs/sdks/aigateway/README.md#archiveaigatewaybudget) - Archive AI Gateway budget
- [`aiGatewayArchiveAiGatewayBudgetDefault`](docs/sdks/aigateway/README.md#archiveaigatewaybudgetdefault) - Archive AI Gateway budget default
- [`aiGatewayCreateAiGatewayByokCredential`](docs/sdks/aigateway/README.md#createaigatewaybyokcredential) - Create a BYOK credential
- [`aiGatewayCreateAiGatewayRule`](docs/sdks/aigateway/README.md#createaigatewayrule) - Create rule
- [`aiGatewayCreateAiGatewayVirtualModelConfig`](docs/sdks/aigateway/README.md#createaigatewayvirtualmodelconfig) - Create virtual model config
- [`aiGatewayDeleteAiGatewayByokCredential`](docs/sdks/aigateway/README.md#deleteaigatewaybyokcredential) - Delete a BYOK credential
- [`aiGatewayDeleteAiGatewayRule`](docs/sdks/aigateway/README.md#deleteaigatewayrule) - Delete rule
- [`aiGatewayDeleteAiGatewayVirtualModelConfig`](docs/sdks/aigateway/README.md#deleteaigatewayvirtualmodelconfig) - Delete virtual model config
- [`aiGatewayDeleteAiGatewayVirtualModelConfigBySlug`](docs/sdks/aigateway/README.md#deleteaigatewayvirtualmodelconfigbyslug) - Delete virtual model config
- [`aiGatewayGetAiGatewayByokCredential`](docs/sdks/aigateway/README.md#getaigatewaybyokcredential) - Get a BYOK credential
- [`aiGatewayGetAiGatewayVirtualModelConfig`](docs/sdks/aigateway/README.md#getaigatewayvirtualmodelconfig) - Get virtual model config
- [`aiGatewayGetAiGatewayVirtualModelConfigBySlug`](docs/sdks/aigateway/README.md#getaigatewayvirtualmodelconfigbyslug) - Get virtual model config
- [`aiGatewayListAiGatewayBudgetDefaults`](docs/sdks/aigateway/README.md#listaigatewaybudgetdefaults) - List AI Gateway budget defaults
- [`aiGatewayListAiGatewayBudgets`](docs/sdks/aigateway/README.md#listaigatewaybudgets) - List AI Gateway budgets
- [`aiGatewayListAiGatewayByokCredentials`](docs/sdks/aigateway/README.md#listaigatewaybyokcredentials) - List BYOK credentials
- [`aiGatewayListAiGatewayRouters`](docs/sdks/aigateway/README.md#listaigatewayrouters) - List AI Gateway routers
- [`aiGatewayListAiGatewayRules`](docs/sdks/aigateway/README.md#listaigatewayrules) - List rules
- [`aiGatewayListAiGatewayVirtualModelConfigs`](docs/sdks/aigateway/README.md#listaigatewayvirtualmodelconfigs) - List virtual model configs
- [`aiGatewayUpdateAiGatewayByokCredential`](docs/sdks/aigateway/README.md#updateaigatewaybyokcredential) - Update a BYOK credential
- [`aiGatewayUpdateAiGatewayRule`](docs/sdks/aigateway/README.md#updateaigatewayrule) - Update rule
- [`aiGatewayUpdateAiGatewayVirtualModelConfig`](docs/sdks/aigateway/README.md#updateaigatewayvirtualmodelconfig) - Update virtual model config
- [`aiGatewayUpdateAiGatewayVirtualModelConfigBySlug`](docs/sdks/aigateway/README.md#updateaigatewayvirtualmodelconfigbyslug) - Update virtual model config
- [`aiGatewayUpdateApiKeyQuota`](docs/sdks/aigateway/README.md#updateapikeyquota) - Update an AI Gateway API key budget
- [`aiGatewayUpsertAiGatewayBudget`](docs/sdks/aigateway/README.md#upsertaigatewaybudget) - Upsert AI Gateway budget
- [`aiGatewayUpsertAiGatewayBudgetDefault`](docs/sdks/aigateway/README.md#upsertaigatewaybudgetdefault) - Upsert AI Gateway budget default
- [`aliasesAssignAlias`](docs/sdks/aliases/README.md#assignalias) - Assign an Alias
- [`aliasesDeleteAlias`](docs/sdks/aliases/README.md#deletealias) - Delete an Alias
- [`aliasesGetAlias`](docs/sdks/aliases/README.md#getalias) - Get an Alias
- [`aliasesGetUrlProtectionBypass`](docs/sdks/aliases/README.md#geturlprotectionbypass) - Get the shareable links for a URL
- [`aliasesListAliases`](docs/sdks/aliases/README.md#listaliases) - List aliases
- [`aliasesListDeploymentAliases`](docs/sdks/aliases/README.md#listdeploymentaliases) - List Deployment Aliases
- [`aliasesPatchUrlProtectionBypass`](docs/sdks/aliases/README.md#patchurlprotectionbypass) - Update the protection bypass for a URL
- [`artifactsArtifactExists`](docs/sdks/artifacts/README.md#artifactexists) - Check if a cache artifact exists
- [`artifactsArtifactQuery`](docs/sdks/artifacts/README.md#artifactquery) - Query information about an artifact
- [`artifactsDeleteAllArtifacts`](docs/sdks/artifacts/README.md#deleteallartifacts) - Delete all cache artifacts
- [`artifactsDownloadArtifact`](docs/sdks/artifacts/README.md#downloadartifact) - Download a cache artifact
- [`artifactsRecordEvents`](docs/sdks/artifacts/README.md#recordevents) - Record an artifacts cache usage event
- [`artifactsStatus`](docs/sdks/artifacts/README.md#status) - Get status of Remote Caching for this principal
- [`artifactsUploadArtifact`](docs/sdks/artifacts/README.md#uploadartifact) - Upload a cache artifact
- [`authenticationCreateAuthToken`](docs/sdks/authentication/README.md#createauthtoken) - Create an Auth Token
- [`authenticationDeleteAuthToken`](docs/sdks/authentication/README.md#deleteauthtoken) - Delete an authentication token
- [`authenticationGetAuthToken`](docs/sdks/authentication/README.md#getauthtoken) - Get Auth Token Metadata
- [`authenticationListAuthTokens`](docs/sdks/authentication/README.md#listauthtokens) - List Auth Tokens
- [`billingBuyCredits`](docs/sdks/billing/README.md#buycredits) - Purchase credits
- [`bulkRedirectsDeleteRedirects`](docs/sdks/bulkredirects/README.md#deleteredirects) - Delete project-level redirects.
- [`bulkRedirectsEditRedirect`](docs/sdks/bulkredirects/README.md#editredirect) - Edit a project-level redirect.
- [`bulkRedirectsGetRedirects`](docs/sdks/bulkredirects/README.md#getredirects) - Gets project-level redirects.
- [`bulkRedirectsGetVersions`](docs/sdks/bulkredirects/README.md#getversions) - Get the version history for a project's redirects.
- [`bulkRedirectsRestoreRedirects`](docs/sdks/bulkredirects/README.md#restoreredirects) - Restore staged project-level redirects to their production version.
- [`bulkRedirectsStageRedirects`](docs/sdks/bulkredirects/README.md#stageredirects) - Stages new redirects for a project.
- [`bulkRedirectsUpdateVersion`](docs/sdks/bulkredirects/README.md#updateversion) - Promote a staging version to production or restore a previous production version.
- [`certsGetCertById`](docs/sdks/certs/README.md#getcertbyid) - Get cert by id
- [`certsGetCerts`](docs/sdks/certs/README.md#getcerts) - Get certs
- [`certsIssueCert`](docs/sdks/certs/README.md#issuecert) - Issue a new cert
- [`certsRemoveCert`](docs/sdks/certs/README.md#removecert) - Remove cert
- [`certsUploadCert`](docs/sdks/certs/README.md#uploadcert) - Upload a cert
- [`checksV2CreateDeploymentCheckRun`](docs/sdks/checksv2/README.md#createdeploymentcheckrun) - Create a check run
- [`checksV2CreateProjectCheck`](docs/sdks/checksv2/README.md#createprojectcheck) - Create a check
- [`checksV2DeleteProjectCheck`](docs/sdks/checksv2/README.md#deleteprojectcheck) - Delete a check
- [`checksV2GetDeploymentCheckRun`](docs/sdks/checksv2/README.md#getdeploymentcheckrun) - Get a check run
- [`checksV2GetProjectCheck`](docs/sdks/checksv2/README.md#getprojectcheck) - Get a check
- [`checksV2ListCheckRuns`](docs/sdks/checksv2/README.md#listcheckruns) - List runs for a check
- [`checksV2ListDeploymentCheckRuns`](docs/sdks/checksv2/README.md#listdeploymentcheckruns) - List check runs for a deployment
- [`checksV2ListProjectChecks`](docs/sdks/checksv2/README.md#listprojectchecks) - List all checks for a project
- [`checksV2UpdateDeploymentCheckRun`](docs/sdks/checksv2/README.md#updatedeploymentcheckrun) - Update a check run
- [`checksV2UpdateProjectCheck`](docs/sdks/checksv2/README.md#updateprojectcheck) - Update a check
- [`connectDeleteConnector`](docs/sdks/connect/README.md#deleteconnector) - Delete a connector
- [`connectDeleteConnectorProjectConnection`](docs/sdks/connect/README.md#deleteconnectorprojectconnection) - Disconnect a connector from a project
- [`connectDisconnectConnectorProjectEnvironment`](docs/sdks/connect/README.md#disconnectconnectorprojectenvironment) - Disconnect a connector from a project environment
- [`connectEjectManagedConnector`](docs/sdks/connect/README.md#ejectmanagedconnector) - Eject a managed connector
- [`connectGetConnector`](docs/sdks/connect/README.md#getconnector) - Get a connector
- [`connectGetConnectorProjectConnection`](docs/sdks/connect/README.md#getconnectorprojectconnection) - Get a connector project connection
- [`connectListConnectorProjectConnections`](docs/sdks/connect/README.md#listconnectorprojectconnections) - List projects for a connector
- [`connectListConnectors`](docs/sdks/connect/README.md#listconnectors) - List connectors
- [`connectListProjectConnectorConnections`](docs/sdks/connect/README.md#listprojectconnectorconnections) - List connectors for a project
- [`connectReplaceConnectorTriggerDestinations`](docs/sdks/connect/README.md#replaceconnectortriggerdestinations) - Update connector trigger destinations
- [`connectUpdateConnector`](docs/sdks/connect/README.md#updateconnector) - Update a connector
- [`connectUpsertConnectorProjectConnection`](docs/sdks/connect/README.md#upsertconnectorprojectconnection) - Create or update a connector project connection
- [`createApiKeys`](docs/sdks/vercel/README.md#createapikeys)
- [`createSpeedInsightsToggle`](docs/sdks/vercel/README.md#createspeedinsightstoggle)
- [`createWebInsightsToggle`](docs/sdks/vercel/README.md#createwebinsightstoggle)
- [`daemonsGetProjectBoxes`](docs/sdks/daemons/README.md#getprojectboxes) - Get project daemons
- [`daemonsPutProjectDaemonInstances`](docs/sdks/daemons/README.md#putprojectdaemoninstances) - Override a project daemon's instance counts
- [`daemonsRestartProjectDaemonInstance`](docs/sdks/daemons/README.md#restartprojectdaemoninstance) - Force restart a project daemon instance
- [`deploymentsCancelDeployment`](docs/sdks/deployments/README.md#canceldeployment) - Cancel a deployment
- [`deploymentsCreateDeployment`](docs/sdks/deployments/README.md#createdeployment) - Create a new deployment
- [`deploymentsDeleteDeployment`](docs/sdks/deployments/README.md#deletedeployment) - Delete a Deployment
- [`deploymentsGetDeployment`](docs/sdks/deployments/README.md#getdeployment) - Get a deployment by ID or URL
- [`deploymentsGetDeploymentEvents`](docs/sdks/deployments/README.md#getdeploymentevents) - Get deployment events
- [`deploymentsGetDeploymentFileContents`](docs/sdks/deployments/README.md#getdeploymentfilecontents) - Get Deployment File Contents
- [`deploymentsGetDeployments`](docs/sdks/deployments/README.md#getdeployments) - List deployments
- [`deploymentsListDeploymentFiles`](docs/sdks/deployments/README.md#listdeploymentfiles) - List Deployment Files
- [`deploymentsUpdateIntegrationDeploymentAction`](docs/sdks/deployments/README.md#updateintegrationdeploymentaction) - Update deployment integration action
- [`deploymentsUpdateIntegrationDeploymentAction`](docs/sdks/integrations/README.md#updateintegrationdeploymentaction) - Update deployment integration action
- [`deploymentsUploadFile`](docs/sdks/deployments/README.md#uploadfile) - Upload Deployment Files
- [`dnsCreateRecord`](docs/sdks/dns/README.md#createrecord) - Create a DNS record
- [`dnsGetRecords`](docs/sdks/dns/README.md#getrecords) - List existing DNS records
- [`dnsRemoveRecord`](docs/sdks/dns/README.md#removerecord) - Delete a DNS record
- [`dnsUpdateRecord`](docs/sdks/dns/README.md#updaterecord) - Update an existing DNS record
- [`domainsClaimDomainOwnership`](docs/sdks/domains/README.md#claimdomainownership) - Claim Domain Ownership
- [`domainsCreateOrTransferDomain`](docs/sdks/domains/README.md#createortransferdomain) - Add an existing domain to the Vercel platform
- [`domainsDeleteDomain`](docs/sdks/domains/README.md#deletedomain) - Remove a domain by name
- [`domainsGetDomain`](docs/sdks/domains/README.md#getdomain) - Get Information for a Single Domain
- [`domainsGetDomainConfig`](docs/sdks/domains/README.md#getdomainconfig) - Get a Domain's configuration
- [`domainsGetDomainProjectDomains`](docs/sdks/domains/README.md#getdomainprojectdomains) - List Project Domains by Apex Domain
- [`domainsGetDomains`](docs/sdks/domains/README.md#getdomains) - List all the domains
- [`domainsGetDomainVerificationRecord`](docs/sdks/domains/README.md#getdomainverificationrecord) - Get Domain Verification Record
- [`domainsPatchDomain`](docs/sdks/domains/README.md#patchdomain) - Update or move apex domain
- [`domainsRegistrarBuyDomains`](docs/sdks/domainsregistrar/README.md#buydomains) - Buy multiple domains
- [`domainsRegistrarBuySingleDomain`](docs/sdks/domainsregistrar/README.md#buysingledomain) - Buy a domain
- [`domainsRegistrarGetBulkAvailability`](docs/sdks/domainsregistrar/README.md#getbulkavailability) - Get availability for multiple domains
- [`domainsRegistrarGetBulkPrice`](docs/sdks/domainsregistrar/README.md#getbulkprice) - Get price data for multiple domains
- [`domainsRegistrarGetContactInfoSchema`](docs/sdks/domainsregistrar/README.md#getcontactinfoschema) - Get contact info schema
- [`domainsRegistrarGetDomainAuthCode`](docs/sdks/domainsregistrar/README.md#getdomainauthcode) - Get the auth code for a domain
- [`domainsRegistrarGetDomainAvailability`](docs/sdks/domainsregistrar/README.md#getdomainavailability) - Get availability for a domain
- [`domainsRegistrarGetDomainContactVerification`](docs/sdks/domainsregistrar/README.md#getdomaincontactverification) - Get contact verification status for a domain
- [`domainsRegistrarGetDomainPrice`](docs/sdks/domainsregistrar/README.md#getdomainprice) - Get price data for a domain
- [`domainsRegistrarGetDomainTransferIn`](docs/sdks/domainsregistrar/README.md#getdomaintransferin) - Get a domain's transfer status
- [`domainsRegistrarGetOrder`](docs/sdks/domainsregistrar/README.md#getorder) - Get a domain order
- [`domainsRegistrarGetSupportedTlds`](docs/sdks/domainsregistrar/README.md#getsupportedtlds) - Get supported TLDs
- [`domainsRegistrarGetTld`](docs/sdks/domainsregistrar/README.md#gettld) - Get TLD
- [`domainsRegistrarGetTldPrice`](docs/sdks/domainsregistrar/README.md#gettldprice) - Get TLD price data
- [`domainsRegistrarRenewDomain`](docs/sdks/domainsregistrar/README.md#renewdomain) - Renew a domain
- [`domainsRegistrarSearchDomains`](docs/sdks/domainsregistrar/README.md#searchdomains) - Get Domain Availability and Pricing
- [`domainsRegistrarTransferInDomain`](docs/sdks/domainsregistrar/README.md#transferindomain) - Transfer-in a domain
- [`domainsRegistrarUpdateDomainAutoRenew`](docs/sdks/domainsregistrar/README.md#updatedomainautorenew) - Update auto-renew for a domain
- [`domainsRegistrarUpdateDomainNameservers`](docs/sdks/domainsregistrar/README.md#updatedomainnameservers) - Update nameservers for a domain
- [`drainsCreateDrain`](docs/sdks/drains/README.md#createdrain) - Create a new Drain
- [`drainsDeleteDrain`](docs/sdks/drains/README.md#deletedrain) - Delete a drain
- [`drainsGetDrain`](docs/sdks/drains/README.md#getdrain) - Find a Drain by id
- [`drainsGetDrains`](docs/sdks/drains/README.md#getdrains) - Retrieve a list of all Drains
- [`drainsTestDrain`](docs/sdks/drains/README.md#testdrain) - Validate Drain delivery configuration
- [`drainsUpdateDrain`](docs/sdks/drains/README.md#updatedrain) - Update an existing Drain
- [`drivesBatchDriveFs`](docs/sdks/drives/README.md#batchdrivefs) - Change drive files in a batch
- [`drivesCreateDriveSnapshot`](docs/sdks/drives/README.md#createdrivesnapshot) - Create a drive snapshot
- [`drivesDeleteDriveSnapshot`](docs/sdks/drives/README.md#deletedrivesnapshot) - Delete a drive snapshot
- [`drivesDeleteDriveV1`](docs/sdks/drives/README.md#deletedrivev1) - Delete a drive
- [`drivesExportDriveFs`](docs/sdks/drives/README.md#exportdrivefs) - Export drive files
- [`drivesFlushDriveFs`](docs/sdks/drives/README.md#flushdrivefs) - Flush a drive
- [`drivesForkDriveSnapshotV1`](docs/sdks/drives/README.md#forkdrivesnapshotv1) - Fork a drive snapshot
- [`drivesForkDriveV1`](docs/sdks/drives/README.md#forkdrivev1) - Fork a drive
- [`drivesGetDriveFsCapabilities`](docs/sdks/drives/README.md#getdrivefscapabilities) - Get drive filesystem capabilities
- [`drivesGetDriveFsStat`](docs/sdks/drives/README.md#getdrivefsstat) - Get a drive file
- [`drivesGetDriveSnapshot`](docs/sdks/drives/README.md#getdrivesnapshot) - Get a drive snapshot
- [`drivesGetDriveV1`](docs/sdks/drives/README.md#getdrivev1) - Get a drive
- [`drivesGetOrCreateDriveV1`](docs/sdks/drives/README.md#getorcreatedrivev1) - Get or create a drive
- [`drivesImportDriveFs`](docs/sdks/drives/README.md#importdrivefs) - Import a tar archive into a drive
- [`drivesListDriveFsFiles`](docs/sdks/drives/README.md#listdrivefsfiles) - List drive files
- [`drivesListDriveSnapshots`](docs/sdks/drives/README.md#listdrivesnapshots) - List drive snapshots
- [`drivesListDrivesV1`](docs/sdks/drives/README.md#listdrivesv1) - List drives
- [`drivesReadDriveFsFile`](docs/sdks/drives/README.md#readdrivefsfile) - Read a drive file
- [`drivesRemoveDriveFsFile`](docs/sdks/drives/README.md#removedrivefsfile) - Remove a drive file
- [`drivesRenameDriveFsFile`](docs/sdks/drives/README.md#renamedrivefsfile) - Rename a drive file
- [`drivesWriteDriveFsFile`](docs/sdks/drives/README.md#writedrivefsfile) - Write a drive file
- [`edgeCacheDangerouslyDeleteBySrcImages`](docs/sdks/edgecache/README.md#dangerouslydeletebysrcimages) - Dangerously delete by source image
- [`edgeCacheDangerouslyDeleteByTags`](docs/sdks/edgecache/README.md#dangerouslydeletebytags) - Dangerously delete by tag
- [`edgeCacheInvalidateBySrcImages`](docs/sdks/edgecache/README.md#invalidatebysrcimages) - Invalidate by source image
- [`edgeCacheInvalidateByTags`](docs/sdks/edgecache/README.md#invalidatebytags) - Invalidate by tag
- [`environmentCreateCustomEnvironment`](docs/sdks/environment/README.md#createcustomenvironment) - Create a custom environment for the current project.
- [`environmentCreateSharedEnvVariable`](docs/sdks/environment/README.md#createsharedenvvariable) - Create one or more shared environment variables
- [`environmentDeleteSharedEnvVariable`](docs/sdks/environment/README.md#deletesharedenvvariable) - Delete one or more Env Var
- [`environmentGetCustomEnvironment`](docs/sdks/environment/README.md#getcustomenvironment) - Retrieve a custom environment
- [`environmentGetProjectsByIdOrNameCustomEnvironments`](docs/sdks/environment/README.md#getprojectsbyidornamecustomenvironments) - Retrieve custom environments
- [`environmentGetSharedEnvVar`](docs/sdks/environment/README.md#getsharedenvvar) - Retrieve the decrypted value of a Shared Environment Variable by id.
- [`environmentListSharedEnvVariable`](docs/sdks/environment/README.md#listsharedenvvariable) - Lists all Shared Environment Variables for a team
- [`environmentRemoveCustomEnvironment`](docs/sdks/environment/README.md#removecustomenvironment) - Remove a custom environment
- [`environmentUnlinkSharedEnvVariable`](docs/sdks/environment/README.md#unlinksharedenvvariable) - Disconnects a shared environment variable for a given project
- [`environmentUpdateCustomEnvironment`](docs/sdks/environment/README.md#updatecustomenvironment) - Update a custom environment
- [`environmentUpdateSharedEnvVariable`](docs/sdks/environment/README.md#updatesharedenvvariable) - Updates one or more shared environment variables
- [`featureFlagsCreateFlag`](docs/sdks/featureflags/README.md#createflag) - Create a flag
- [`featureFlagsCreateFlagSegment`](docs/sdks/featureflags/README.md#createflagsegment) - Create a segment
- [`featureFlagsCreateFlagsProjectConnection`](docs/sdks/featureflags/README.md#createflagsprojectconnection) - Connect a project to the flags of this project
- [`featureFlagsCreateSDKKey`](docs/sdks/featureflags/README.md#createsdkkey) - Create an SDK key
- [`featureFlagsDeleteFlag`](docs/sdks/featureflags/README.md#deleteflag) - Delete a flag
- [`featureFlagsDeleteFlagSegment`](docs/sdks/featureflags/README.md#deleteflagsegment) - Delete a segment
- [`featureFlagsDeleteFlagsProjectConnection`](docs/sdks/featureflags/README.md#deleteflagsprojectconnection) - Disconnect a project from the flags of this project
- [`featureFlagsDeleteSDKKey`](docs/sdks/featureflags/README.md#deletesdkkey) - Delete an SDK key
- [`featureFlagsGetDeploymentFeatureFlags`](docs/sdks/featureflags/README.md#getdeploymentfeatureflags) - Retrieve the feature flags of a deployment
- [`featureFlagsGetFlag`](docs/sdks/featureflags/README.md#getflag) - Get a flag
- [`featureFlagsGetFlagSegment`](docs/sdks/featureflags/README.md#getflagsegment) - Get a segment
- [`featureFlagsGetFlagSettings`](docs/sdks/featureflags/README.md#getflagsettings) - Get project flag settings
- [`featureFlagsGetFlagsProjectConnections`](docs/sdks/featureflags/README.md#getflagsprojectconnections) - List flags project connections
- [`featureFlagsGetSDKKeys`](docs/sdks/featureflags/README.md#getsdkkeys) - Get all SDK keys
- [`featureFlagsListFlagLabelCounts`](docs/sdks/featureflags/README.md#listflaglabelcounts) - List attribute label counts
- [`featureFlagsListFlagLabels`](docs/sdks/featureflags/README.md#listflaglabels) - List attribute labels
- [`featureFlagsListFlags`](docs/sdks/featureflags/README.md#listflags) - List flags
- [`featureFlagsListFlagSegments`](docs/sdks/featureflags/README.md#listflagsegments) - List segments
- [`featureFlagsListFlagsV2`](docs/sdks/featureflags/README.md#listflagsv2) - List flags
- [`featureFlagsListFlagVersions`](docs/sdks/featureflags/README.md#listflagversions) - List flag versions
- [`featureFlagsListTeamFlags`](docs/sdks/featureflags/README.md#listteamflags) - List all flags for a team
- [`featureFlagsListTeamFlagSettings`](docs/sdks/featureflags/README.md#listteamflagsettings) - List team project flag settings
- [`featureFlagsListTeamFlagsV2`](docs/sdks/featureflags/README.md#listteamflagsv2) - List all flags for a team
- [`featureFlagsLookupFlagLabels`](docs/sdks/featureflags/README.md#lookupflaglabels) - Look up attribute labels
- [`featureFlagsSignFlagOverrides`](docs/sdks/featureflags/README.md#signflagoverrides) - Sign flag overrides
- [`featureFlagsUpdateFlag`](docs/sdks/featureflags/README.md#updateflag) - Update a flag
- [`featureFlagsUpdateFlagSegment`](docs/sdks/featureflags/README.md#updateflagsegment) - Update a segment
- [`featureFlagsUpdateFlagSettings`](docs/sdks/featureflags/README.md#updateflagsettings) - Update project flag settings
- [`getDomainsRecordsByRecordId`](docs/sdks/vercel/README.md#getdomainsrecordsbyrecordid)
- [`globalConfigCreateEdgeConfig`](docs/sdks/globalconfig/README.md#createedgeconfig) - Create a Global Config
- [`globalConfigCreateEdgeConfigToken`](docs/sdks/globalconfig/README.md#createedgeconfigtoken) - Create a Global Config token
- [`globalConfigDeleteEdgeConfig`](docs/sdks/globalconfig/README.md#deleteedgeconfig) - Delete a Global Config
- [`globalConfigDeleteEdgeConfigSchema`](docs/sdks/globalconfig/README.md#deleteedgeconfigschema) - Delete a Global Config's schema
- [`globalConfigDeleteEdgeConfigTokens`](docs/sdks/globalconfig/README.md#deleteedgeconfigtokens) - Delete one or more Global Config tokens
- [`globalConfigGetEdgeConfig`](docs/sdks/globalconfig/README.md#getedgeconfig) - Get a Global Config
- [`globalConfigGetEdgeConfigBackup`](docs/sdks/globalconfig/README.md#getedgeconfigbackup) - Get Global Config backup
- [`globalConfigGetEdgeConfigBackups`](docs/sdks/globalconfig/README.md#getedgeconfigbackups) - Get Global Config backups
- [`globalConfigGetEdgeConfigItem`](docs/sdks/globalconfig/README.md#getedgeconfigitem) - Get a Global Config item
- [`globalConfigGetEdgeConfigItems`](docs/sdks/globalconfig/README.md#getedgeconfigitems) - Get Global Config items
- [`globalConfigGetEdgeConfigs`](docs/sdks/globalconfig/README.md#getedgeconfigs) - Get Global Configs
- [`globalConfigGetEdgeConfigSchema`](docs/sdks/globalconfig/README.md#getedgeconfigschema) - Get Global Config schema
- [`globalConfigGetEdgeConfigTokens`](docs/sdks/globalconfig/README.md#getedgeconfigtokens) - Get all tokens of a Global Config
- [`globalConfigLookupEdgeConfigToken`](docs/sdks/globalconfig/README.md#lookupedgeconfigtoken) - Look up a Global Config token
- [`globalConfigPatchEdgeConfigItems`](docs/sdks/globalconfig/README.md#patchedgeconfigitems) - Update Global Config items in batch
- [`globalConfigPatchEdgeConfigSchema`](docs/sdks/globalconfig/README.md#patchedgeconfigschema) - Update Global Config schema
- [`globalConfigRestoreEdgeConfigBackup`](docs/sdks/globalconfig/README.md#restoreedgeconfigbackup) - Restore Global Config backup
- [`globalConfigUpdateEdgeConfig`](docs/sdks/globalconfig/README.md#updateedgeconfig) - Update a Global Config
- [`integrationsConnectIntegrationResourceToProject`](docs/sdks/integrations/README.md#connectintegrationresourcetoproject) - Connect integration resource to project
- [`integrationsCreateIntegrationStoreDirect`](docs/sdks/integrations/README.md#createintegrationstoredirect) - Create integration store (free and paid plans)
- [`integrationsDeleteConfiguration`](docs/sdks/integrations/README.md#deleteconfiguration) - Delete an integration configuration
- [`integrationsGetBillingPlans`](docs/sdks/integrations/README.md#getbillingplans) - List integration billing plans
- [`integrationsGetConfiguration`](docs/sdks/integrations/README.md#getconfiguration) - Retrieve an integration configuration
- [`integrationsGetConfigurationProducts`](docs/sdks/integrations/README.md#getconfigurationproducts) - List products for integration configuration
- [`integrationsGetConfigurations`](docs/sdks/integrations/README.md#getconfigurations) - Get configurations for the authenticated user or team
- [`integrationsGitNamespaces`](docs/sdks/integrations/README.md#gitnamespaces) - List git namespaces by provider
- [`integrationsMintIntegrationResourceToken`](docs/sdks/integrations/README.md#mintintegrationresourcetoken) - Mint an integration resource token
- [`integrationsResolveConfiguration`](docs/sdks/integrations/README.md#resolveconfiguration) - Resolve the installation of an access token
- [`integrationsSearchRepo`](docs/sdks/integrations/README.md#searchrepo) - List git repositories linked to namespace by provider
- [`kmsActivateKmsSigningKey`](docs/sdks/kms/README.md#activatekmssigningkey) - Activate a signing key
- [`kmsCreateKmsIssuer`](docs/sdks/kms/README.md#createkmsissuer) - Create an issuer
- [`kmsCreateKmsIssuerPolicy`](docs/sdks/kms/README.md#createkmsissuerpolicy) - Create an issuer policy
- [`kmsCreateKmsSigningKey`](docs/sdks/kms/README.md#createkmssigningkey) - Create a signing key
- [`kmsDeleteKmsIssuer`](docs/sdks/kms/README.md#deletekmsissuer) - Delete an issuer
- [`kmsDeleteKmsIssuerPolicy`](docs/sdks/kms/README.md#deletekmsissuerpolicy) - Delete an issuer policy
- [`kmsGetKmsIssuer`](docs/sdks/kms/README.md#getkmsissuer) - Get an issuer
- [`kmsListKmsIssuers`](docs/sdks/kms/README.md#listkmsissuers) - List issuers
- [`kmsRevokeKmsSigningKey`](docs/sdks/kms/README.md#revokekmssigningkey) - Revoke a signing key
- [`kmsSignKmsMessage`](docs/sdks/kms/README.md#signkmsmessage) - Sign a message
- [`kmsSignKmsToken`](docs/sdks/kms/README.md#signkmstoken) - Sign a token
- [`kmsUpdateKmsIssuer`](docs/sdks/kms/README.md#updatekmsissuer) - Update an issuer
- [`kmsUpdateKmsIssuerPolicy`](docs/sdks/kms/README.md#updatekmsissuerpolicy) - Update an issuer policy
- [`logDrainsCreateLogDrain`](docs/sdks/logdrains/README.md#createlogdrain) - Creates a new Integration Log Drain (deprecated)
- [`logDrainsDeleteConfigurableLogDrain`](docs/sdks/logdrains/README.md#deleteconfigurablelogdrain) - Deletes a Configurable Log Drain (deprecated)
- [`logDrainsDeleteIntegrationLogDrain`](docs/sdks/logdrains/README.md#deleteintegrationlogdrain) - Deletes the Integration log drain with the provided `id` (deprecated)
- [`logDrainsGetAllLogDrains`](docs/sdks/logdrains/README.md#getalllogdrains) - Retrieves a list of all the Log Drains (deprecated)
- [`logDrainsGetConfigurableLogDrain`](docs/sdks/logdrains/README.md#getconfigurablelogdrain) - Retrieves a Configurable Log Drain (deprecated)
- [`logDrainsGetIntegrationLogDrains`](docs/sdks/logdrains/README.md#getintegrationlogdrains) - Retrieves a list of Integration log drains (deprecated)
- [`logsGetRuntimeLogs`](docs/sdks/logs/README.md#getruntimelogs) - Get logs for a deployment
- [`marketplaceCreateEvent`](docs/sdks/marketplace/README.md#createevent) - Create Event
- [`marketplaceCreateInstallationIntegrationConfiguration`](docs/sdks/marketplace/README.md#createinstallationintegrationconfiguration) - Create one or multiple experimentation items
- [`marketplaceDeleteInstallationIntegrationConfiguration`](docs/sdks/marketplace/README.md#deleteinstallationintegrationconfiguration) - Delete an existing experimentation item
- [`marketplaceDeleteIntegrationResource`](docs/sdks/marketplace/README.md#deleteintegrationresource) - Delete Integration Resource
- [`marketplaceExchangeSsoToken`](docs/sdks/authentication/README.md#exchangessotoken) - SSO Token Exchange
- [`marketplaceExchangeSsoToken`](docs/sdks/marketplace/README.md#exchangessotoken) - SSO Token Exchange
- [`marketplaceFinalizeInstallation`](docs/sdks/marketplace/README.md#finalizeinstallation) - Finalize Installation
- [`marketplaceGetAccountInfo`](docs/sdks/marketplace/README.md#getaccountinfo) - Get Account Information
- [`marketplaceGetInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfig`](docs/sdks/marketplace/README.md#getinstallationsbyintegrationconfigurationidresourcesbyresourceidexperimentationglobalconfig) - Get the data of a user-provided Global Config
- [`marketplaceGetIntegrationResource`](docs/sdks/marketplace/README.md#getintegrationresource) - Get Integration Resource
- [`marketplaceGetIntegrationResources`](docs/sdks/marketplace/README.md#getintegrationresources) - Get Integration Resources
- [`marketplaceGetInvoice`](docs/sdks/marketplace/README.md#getinvoice) - Get Invoice
- [`marketplaceGetMember`](docs/sdks/marketplace/README.md#getmember) - Get Member Information
- [`marketplaceHeadInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfig`](docs/sdks/marketplace/README.md#headinstallationsbyintegrationconfigurationidresourcesbyresourceidexperimentationglobalconfig) - Get the data of a user-provided Global Config
- [`marketplaceImportResource`](docs/sdks/marketplace/README.md#importresource) - Import Resource
- [`marketplaceReplaceInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfig`](docs/sdks/marketplace/README.md#replaceinstallationsbyintegrationconfigurationidresourcesbyresourceidexperimentationglobalconfig) - Push data into a user-provided Global Config
- [`marketplaceRevokeInstallationCredential`](docs/sdks/marketplace/README.md#revokeinstallationcredential) - Revoke Installation Credential
- [`marketplaceRotateInstallationCredential`](docs/sdks/marketplace/README.md#rotateinstallationcredential) - Rotate Installation Credential
- [`marketplaceSubmitBillingData`](docs/sdks/marketplace/README.md#submitbillingdata) - Submit Billing Data
- [`marketplaceSubmitInvoice`](docs/sdks/marketplace/README.md#submitinvoice) - Submit Invoice
- [`marketplaceSubmitPrepaymentBalances`](docs/sdks/marketplace/README.md#submitprepaymentbalances) - Submit Prepayment Balances
- [`marketplaceUpdateInstallation`](docs/sdks/marketplace/README.md#updateinstallation) - Update Installation
- [`marketplaceUpdateInstallationIntegrationConfiguration`](docs/sdks/marketplace/README.md#updateinstallationintegrationconfiguration) - Patch an existing experimentation item
- [`marketplaceUpdateInvoice`](docs/sdks/marketplace/README.md#updateinvoice) - Invoice Actions
- [`marketplaceUpdateResource`](docs/sdks/marketplace/README.md#updateresource) - Update Resource
- [`marketplaceUpdateResourceSecretsById`](docs/sdks/marketplace/README.md#updateresourcesecretsbyid) - Update Resource Secrets
- [`microfrontendsCreateMicrofrontendsGroupWithApplications`](docs/sdks/microfrontends/README.md#createmicrofrontendsgroupwithapplications) - Create a microfrontends group with applications
- [`microfrontendsGetMicrofrontendsConfig`](docs/sdks/microfrontends/README.md#getmicrofrontendsconfig) - Get microfrontends config for a deployment
- [`microfrontendsGetMicrofrontendsConfigForProject`](docs/sdks/microfrontends/README.md#getmicrofrontendsconfigforproject) - Get microfrontends config for a project
- [`microfrontendsGetMicrofrontendsGroups`](docs/sdks/microfrontends/README.md#getmicrofrontendsgroups) - List microfrontends groups
- [`microfrontendsGetMicrofrontendsInGroup`](docs/sdks/microfrontends/README.md#getmicrofrontendsingroup) - List projects in a microfrontends group
- [`networkingCreateNetwork`](docs/sdks/networking/README.md#createnetwork) - Create a Secure Compute network
- [`networkingCreatePrivateLinkEndpoint`](docs/sdks/networking/README.md#createprivatelinkendpoint) - Create a PrivateLink endpoint
- [`networkingCreatePrivateLinkNetworkEndpoint`](docs/sdks/networking/README.md#createprivatelinknetworkendpoint) - Create a Secure Compute network PrivateLink endpoint
- [`networkingDeleteNetwork`](docs/sdks/networking/README.md#deletenetwork) - Delete a Secure Compute network
- [`networkingDeletePrivateLinkEndpoint`](docs/sdks/networking/README.md#deleteprivatelinkendpoint) - Delete a PrivateLink endpoint
- [`networkingDeletePrivateLinkNetworkEndpoint`](docs/sdks/networking/README.md#deleteprivatelinknetworkendpoint) - Delete a Secure Compute network PrivateLink endpoint
- [`networkingListNetworks`](docs/sdks/networking/README.md#listnetworks) - List Secure Compute networks
- [`networkingListPrivateLinkEndpoints`](docs/sdks/networking/README.md#listprivatelinkendpoints) - List PrivateLink endpoints
- [`networkingListPrivateLinkNetworkEndpoints`](docs/sdks/networking/README.md#listprivatelinknetworkendpoints) - List Secure Compute network PrivateLink endpoints
- [`networkingReadNetwork`](docs/sdks/networking/README.md#readnetwork) - Read a Secure Compute network
- [`networkingReadPrivateLinkEndpoint`](docs/sdks/networking/README.md#readprivatelinkendpoint) - Read a PrivateLink endpoint
- [`networkingReadPrivateLinkNetworkEndpoint`](docs/sdks/networking/README.md#readprivatelinknetworkendpoint) - Read a Secure Compute network PrivateLink endpoint
- [`networkingUpdateNetwork`](docs/sdks/networking/README.md#updatenetwork) - Update a Secure Compute network
- [`networkingUpdatePrivateLinkEndpoint`](docs/sdks/networking/README.md#updateprivatelinkendpoint) - Update a PrivateLink endpoint
- [`networkingUpdatePrivateLinkNetworkEndpoint`](docs/sdks/networking/README.md#updateprivatelinknetworkendpoint) - Update a Secure Compute network PrivateLink endpoint
- [`networkingUpdateStaticIps`](docs/sdks/networking/README.md#updatestaticips) - Configures Static IPs for a project
- [`networkingUpdateStaticIps`](docs/sdks/staticips/README.md#updatestaticips) - Configures Static IPs for a project
- [`observabilityDeleteObservabilityMetricMetadata`](docs/sdks/observability/README.md#deleteobservabilitymetricmetadata) - Delete custom metric metadata
- [`observabilityGetObservabilityConfigurationProjects`](docs/sdks/observability/README.md#getobservabilityconfigurationprojects) - Lists disabled Observability Plus projects
- [`observabilityGetObservabilityMetricMetadata`](docs/sdks/observability/README.md#getobservabilitymetricmetadata) - Get custom metric metadata
- [`observabilityListObservabilityMetricAttributes`](docs/sdks/observability/README.md#listobservabilitymetricattributes) - List custom metric attributes
- [`observabilityListObservabilityMetrics`](docs/sdks/observability/README.md#listobservabilitymetrics) - List metrics
- [`observabilityQueryObservabilityMetrics`](docs/sdks/observability/README.md#queryobservabilitymetrics) - Query metrics
- [`observabilityUpdateObservabilityConfigurationProject`](docs/sdks/observability/README.md#updateobservabilityconfigurationproject) - Updates a disabled Observability Plus project setting
- [`observabilityUpdateObservabilityMetricMetadata`](docs/sdks/observability/README.md#updateobservabilitymetricmetadata) - Set custom metric metadata
- [`organizationsCreateOrganization`](docs/sdks/organizations/README.md#createorganization) - Create an Organization
- [`organizationsDeleteOrganizationDsyncGroup`](docs/sdks/organizations/README.md#deleteorganizationdsyncgroup) - Delete Organization Directory Sync Group Configuration
- [`organizationsGetOrganization`](docs/sdks/organizations/README.md#getorganization) - Get an Organization
- [`organizationsGetOrganizationDsyncGroup`](docs/sdks/organizations/README.md#getorganizationdsyncgroup) - Get Organization Directory Sync Group
- [`organizationsListOrganizationDsyncGroups`](docs/sdks/organizations/README.md#listorganizationdsyncgroups) - List Organization Directory Sync Groups
- [`organizationsListOrganizations`](docs/sdks/organizations/README.md#listorganizations) - List Organizations
- [`organizationsListOrganizationTeams`](docs/sdks/organizations/README.md#listorganizationteams) - List Organization Teams
- [`organizationsPutOrganizationDsyncGroup`](docs/sdks/organizations/README.md#putorganizationdsyncgroup) - Create or Replace Organization Directory Sync Group Configuration
- [`organizationsPutOrganizationTeamDsync`](docs/sdks/organizations/README.md#putorganizationteamdsync) - Update Organization Team Directory Sync Mode
- [`organizationsRemoveOrganizationTeam`](docs/sdks/organizations/README.md#removeorganizationteam) - Delete Team from Organization
- [`organizationsUpdateOrganization`](docs/sdks/organizations/README.md#updateorganization) - Update an Organization
- [`perimetersCreatePerimeter`](docs/sdks/perimeters/README.md#createperimeter) - Create a perimeter
- [`perimetersDeletePerimeter`](docs/sdks/perimeters/README.md#deleteperimeter) - Delete a perimeter
- [`perimetersGetPerimeter`](docs/sdks/perimeters/README.md#getperimeter) - Get a perimeter
- [`perimetersGetPerimeterVersion`](docs/sdks/perimeters/README.md#getperimeterversion) - Get a perimeter version
- [`perimetersListPerimeters`](docs/sdks/perimeters/README.md#listperimeters) - List perimeters
- [`perimetersListPerimeterVersions`](docs/sdks/perimeters/README.md#listperimeterversions) - List perimeter versions
- [`perimetersPutPerimeter`](docs/sdks/perimeters/README.md#putperimeter) - Replace a perimeter
- [`perimetersRenamePerimeter`](docs/sdks/perimeters/README.md#renameperimeter) - Rename a perimeter
- [`perimetersRollbackPerimeter`](docs/sdks/perimeters/README.md#rollbackperimeter) - Roll back a perimeter
- [`projectMembersAddProjectMember`](docs/sdks/projectmembers/README.md#addprojectmember) - Adds a new member to a project.
- [`projectMembersGetProjectMembers`](docs/sdks/projectmembers/README.md#getprojectmembers) - List project members
- [`projectMembersRemoveProjectMember`](docs/sdks/projectmembers/README.md#removeprojectmember) - Remove a Project Member
- [`projectRoutesAddRoute`](docs/sdks/projectroutes/README.md#addroute) - Add a routing rule
- [`projectRoutesDeleteRoutes`](docs/sdks/projectroutes/README.md#deleteroutes) - Delete routing rules
- [`projectRoutesEditRoute`](docs/sdks/projectroutes/README.md#editroute) - Edit a routing rule
- [`projectRoutesGenerateRoute`](docs/sdks/projectroutes/README.md#generateroute) - Generate a routing rule from natural language
- [`projectRoutesGetRoutes`](docs/sdks/projectroutes/README.md#getroutes) - Get project routing rules
- [`projectRoutesGetRouteVersions`](docs/sdks/projectroutes/README.md#getrouteversions) - Get routing rule version history
- [`projectRoutesStageRoutes`](docs/sdks/projectroutes/README.md#stageroutes) - Stage routing rules
- [`projectRoutesUpdateRouteVersions`](docs/sdks/projectroutes/README.md#updaterouteversions) - Promote, restore, or discard a routing rule version
- [`projectsAcceptProjectTransferRequest`](docs/sdks/projects/README.md#acceptprojecttransferrequest) - Accept project transfer request
- [`projectsAddProjectDomain`](docs/sdks/projects/README.md#addprojectdomain) - Add a domain to a project
- [`projectsBatchRemoveProjectEnv`](docs/sdks/projects/README.md#batchremoveprojectenv) - Batch remove environment variables
- [`projectsCreateProject`](docs/sdks/projects/README.md#createproject) - Create a new project
- [`projectsCreateProjectEnv`](docs/sdks/projects/README.md#createprojectenv) - Create one or more environment variables
- [`projectsCreateProjectTransferRequest`](docs/sdks/projects/README.md#createprojecttransferrequest) - Create project transfer request
- [`projectsCreateTraceSession`](docs/sdks/projects/README.md#createtracesession) - Create a trace session token for a deployment
- [`projectsDeleteProject`](docs/sdks/projects/README.md#deleteproject) - Delete a Project
- [`projectsDeleteProjectAvatar`](docs/sdks/projects/README.md#deleteprojectavatar) - Delete a project avatar
- [`projectsEditProjectEnv`](docs/sdks/projects/README.md#editprojectenv) - Edit an environment variable
- [`projectsFilterProjectEnvs`](docs/sdks/projects/README.md#filterprojectenvs) - Retrieve the environment variables of a project by id or name
- [`projectsGetProject`](docs/sdks/projects/README.md#getproject) - Find a project by id or name
- [`projectsGetProjectDomain`](docs/sdks/projects/README.md#getprojectdomain) - Get a project domain
- [`projectsGetProjectDomains`](docs/sdks/projects/README.md#getprojectdomains) - Retrieve project domains by project by id or name
- [`projectsGetProjectEnv`](docs/sdks/projects/README.md#getprojectenv) - Retrieve the decrypted value of an environment variable of a project by id
- [`projectsGetProjects`](docs/sdks/projects/README.md#getprojects) - Retrieve a list of projects
- [`projectsGetProjectToken`](docs/sdks/projects/README.md#getprojecttoken) - Generate a project OIDC token
- [`projectsGetProjectTrace`](docs/sdks/projects/README.md#getprojecttrace) - Get a project trace by request ID
- [`projectsGetProjectTrustedSources`](docs/sdks/projects/README.md#getprojecttrustedsources) - Get Trusted Sources
- [`projectsListPromoteAliases`](docs/sdks/projects/README.md#listpromotealiases) - Gets a list of aliases with status for the current promote
- [`projectsMoveProjectDomain`](docs/sdks/projects/README.md#moveprojectdomain) - Move a project domain
- [`projectsPauseProject`](docs/sdks/projects/README.md#pauseproject) - Pause a project
- [`projectsRemoveProjectDomain`](docs/sdks/projects/README.md#removeprojectdomain) - Remove a domain from a project
- [`projectsRemoveProjectEnv`](docs/sdks/projects/README.md#removeprojectenv) - Remove an environment variable
- [`projectsRequestPromote`](docs/sdks/projects/README.md#requestpromote) - Point production traffic to a given deployment
- [`projectsRequestRollback`](docs/sdks/projects/README.md#requestrollback) - Point production traffic to a previous production deployment by ID
- [`projectsUnpauseProject`](docs/sdks/projects/README.md#unpauseproject) - Unpause a project
- [`projectsUpdateMicrofrontends`](docs/sdks/projects/README.md#updatemicrofrontends) - Update the microfrontends settings
- [`projectsUpdateProject`](docs/sdks/projects/README.md#updateproject) - Update an existing project
- [`projectsUpdateProjectDomain`](docs/sdks/projects/README.md#updateprojectdomain) - Update a project domain
- [`projectsUpdateProjectProtectionBypass`](docs/sdks/projects/README.md#updateprojectprotectionbypass) - Update Protection Bypass for Automation
- [`projectsUpdateProjectsByProjectIdRollbackByDeploymentIdUpdateDescription`](docs/sdks/projects/README.md#updateprojectsbyprojectidrollbackbydeploymentidupdatedescription) - Updates the description for a rollback
- [`projectsUpdateProjectTrustedSources`](docs/sdks/projects/README.md#updateprojecttrustedsources) - Update Trusted Sources
- [`projectsUploadProjectAvatar`](docs/sdks/projects/README.md#uploadprojectavatar) - Upload a project avatar
- [`projectsVerifyProjectDomain`](docs/sdks/projects/README.md#verifyprojectdomain) - Verify project domain
- [`replaceDomainsByDomainRecords`](docs/sdks/vercel/README.md#replacedomainsbydomainrecords)
- [`rollingReleaseApproveRollingReleaseStage`](docs/sdks/rollingrelease/README.md#approverollingreleasestage) - Update the active rolling release to the next stage for a project
- [`rollingReleaseCompleteRollingRelease`](docs/sdks/rollingrelease/README.md#completerollingrelease) - Complete the rolling release for the project
- [`rollingReleaseDeleteRollingReleaseConfig`](docs/sdks/rollingrelease/README.md#deleterollingreleaseconfig) - Delete rolling release configuration
- [`rollingReleaseGetRollingRelease`](docs/sdks/rollingrelease/README.md#getrollingrelease) - Get the active rolling release information for a project
- [`rollingReleaseGetRollingReleaseBillingStatus`](docs/sdks/rollingrelease/README.md#getrollingreleasebillingstatus) - Get rolling release billing status
- [`rollingReleaseGetRollingReleaseConfig`](docs/sdks/rollingrelease/README.md#getrollingreleaseconfig) - Get rolling release configuration
- [`rollingReleaseGetRollingReleaseHealthChecks`](docs/sdks/rollingrelease/README.md#getrollingreleasehealthchecks) - List the health checks of a rolling release stage
- [`rollingReleaseGetRollingReleaseV2`](docs/sdks/rollingrelease/README.md#getrollingreleasev2) - Get the rolling release for a project
- [`rollingReleaseStartRollingRelease`](docs/sdks/rollingrelease/README.md#startrollingrelease) - Start a rolling release for the project
- [`rollingReleaseUpdateRollingReleaseConfig`](docs/sdks/rollingrelease/README.md#updaterollingreleaseconfig) - Update the rolling release settings for the project
- [`sandboxesCreateSandboxesSessionsBySessionIdSnapshotV2`](docs/sdks/sandboxes/README.md#createsandboxessessionsbysessionidsnapshotv2) - Create a snapshot
- [`sandboxesCreateSandboxesSessionsBySessionIdSnapshotV3`](docs/sdks/sandboxes/README.md#createsandboxessessionsbysessionidsnapshotv3) - Create a snapshot
- [`sandboxesCreateSessionDirectory`](docs/sdks/sandboxes/README.md#createsessiondirectory) - Create a directory
- [`sandboxesDeleteSandbox`](docs/sdks/sandboxes/README.md#deletesandbox) - Delete a sandbox
- [`sandboxesDeleteSessionSnapshot`](docs/sdks/sandboxes/README.md#deletesessionsnapshot) - Delete a snapshot
- [`sandboxesExtendSessionTimeout`](docs/sdks/sandboxes/README.md#extendsessiontimeout) - Extend session timeout
- [`sandboxesGetNamedSandbox`](docs/sdks/sandboxes/README.md#getnamedsandbox) - Get a named sandbox
- [`sandboxesGetSession`](docs/sdks/sandboxes/README.md#getsession) - Get a session
- [`sandboxesGetSessionCommand`](docs/sdks/sandboxes/README.md#getsessioncommand) - Get a command
- [`sandboxesGetSessionSnapshot`](docs/sdks/sandboxes/README.md#getsessionsnapshot) - Get a snapshot
- [`sandboxesKillSessionCommand`](docs/sdks/sandboxes/README.md#killsessioncommand) - Kill a command
- [`sandboxesListNamedSandboxes`](docs/sdks/sandboxes/README.md#listnamedsandboxes) - List sandboxes
- [`sandboxesListSessionCommands`](docs/sdks/sandboxes/README.md#listsessioncommands) - List commands
- [`sandboxesListSessions`](docs/sdks/sandboxes/README.md#listsessions) - List sessions
- [`sandboxesListSessionSnapshots`](docs/sdks/sandboxes/README.md#listsessionsnapshots) - List snapshots
- [`sandboxesReadSessionFile`](docs/sdks/sandboxes/README.md#readsessionfile) - Read a file
- [`sandboxesStopSession`](docs/sdks/sandboxes/README.md#stopsession) - Stop a session
- [`sandboxesUpdateSessionNetworkPolicy`](docs/sdks/sandboxes/README.md#updatesessionnetworkpolicy) - Update network policy
- [`sandboxesWriteSessionCommandStdin`](docs/sdks/sandboxes/README.md#writesessioncommandstdin) - Write to command stdin
- [`sandboxesWriteSessionFiles`](docs/sdks/sandboxes/README.md#writesessionfiles) - Write files
- [`securityActivateTeamFirewallConfig`](docs/sdks/security/README.md#activateteamfirewallconfig) - Activate Team Firewall Configuration
- [`securityAddBypassIp`](docs/sdks/security/README.md#addbypassip) - Create System Bypass Rule
- [`securityApprovePageIntegrityItem`](docs/sdks/security/README.md#approvepageintegrityitem) - Approve Page Integrity Inventory Item
- [`securityBatchApprovePageIntegrityItems`](docs/sdks/security/README.md#batchapprovepageintegrityitems) - Batch Approve Page Integrity Inventory Items
- [`securityBatchDeletePageIntegrityItems`](docs/sdks/security/README.md#batchdeletepageintegrityitems) - Batch Delete Page Integrity Inventory Items
- [`securityBatchRejectPageIntegrityItems`](docs/sdks/security/README.md#batchrejectpageintegrityitems) - Batch Reject Page Integrity Inventory Items
- [`securityClearPageIntegrityInventory`](docs/sdks/security/README.md#clearpageintegrityinventory) - Clear Page Integrity Inventory
- [`securityCreateSecurityFirewallConfigByConfigVersionActivate`](docs/sdks/security/README.md#createsecurityfirewallconfigbyconfigversionactivate) - Returns activated WAF config
- [`securityDeletePageIntegrityResource`](docs/sdks/security/README.md#deletepageintegrityresource) - Delete Page Integrity Resource
- [`securityDeleteSecurityFirewallConfigByConfigVersion`](docs/sdks/security/README.md#deletesecurityfirewallconfigbyconfigversion) - Returns activated WAF config
- [`securityDeleteTeamFirewallConfig`](docs/sdks/security/README.md#deleteteamfirewallconfig) - Delete Team Firewall Configuration Version
- [`securityGenerateFirewallRule`](docs/sdks/security/README.md#generatefirewallrule) - Generate a firewall rule from natural language
- [`securityGetActiveAttackStatus`](docs/sdks/security/README.md#getactiveattackstatus) - Read active attack data
- [`securityGetBypassIp`](docs/sdks/security/README.md#getbypassip) - Read System Bypass
- [`securityGetFirewallConfig`](docs/sdks/security/README.md#getfirewallconfig) - Read Firewall Configuration
- [`securityGetPageIntegrityConfig`](docs/sdks/security/README.md#getpageintegrityconfig) - Read Page Integrity Config
- [`securityGetPageIntegrityScriptSrcPreview`](docs/sdks/security/README.md#getpageintegrityscriptsrcpreview) - Preview Page Integrity Enforced CSP
- [`securityGetSecurityFirewallConfig`](docs/sdks/security/README.md#getsecurityfirewallconfig) - Returns activated WAF config
- [`securityGetSecurityFirewallEvents`](docs/sdks/security/README.md#getsecurityfirewallevents) - Read Firewall Actions by Project
- [`securityGetSecurityFirewallEventsSummary`](docs/sdks/security/README.md#getsecurityfirewalleventssummary) - Read Firewall Actions Summary by Project
- [`securityGetTeamFirewallConfig`](docs/sdks/security/README.md#getteamfirewallconfig) - Read Team Firewall Configuration Version
- [`securityGetTeamFirewallConfigProjects`](docs/sdks/security/README.md#getteamfirewallconfigprojects) - Read Project Firewall Configurations for a Team
- [`securityListPageIntegrityItems`](docs/sdks/security/README.md#listpageintegrityitems) - List Page Integrity Inventory Items
- [`securityListSuggestedConnectSrcPatterns`](docs/sdks/security/README.md#listsuggestedconnectsrcpatterns) - List Suggested Connect-Src Patterns
- [`securityListSuggestedScriptApprovalPatterns`](docs/sdks/security/README.md#listsuggestedscriptapprovalpatterns) - List Suggested Script Approval Patterns
- [`securityListTeamFirewallConfigs`](docs/sdks/security/README.md#listteamfirewallconfigs) - Read Team Firewall Configuration
- [`securityModifyTeamFirewallConfigDraft`](docs/sdks/security/README.md#modifyteamfirewallconfigdraft) - Modify Team Firewall Draft Configuration
- [`securityPutFirewallConfig`](docs/sdks/security/README.md#putfirewallconfig) - Put Firewall Configuration
- [`securityPutPageIntegrityConfig`](docs/sdks/security/README.md#putpageintegrityconfig) - Update Page Integrity Config
- [`securityRejectPageIntegrityItem`](docs/sdks/security/README.md#rejectpageintegrityitem) - Reject Page Integrity Inventory Item
- [`securityRemoveBypassIp`](docs/sdks/security/README.md#removebypassip) - Remove System Bypass Rule
- [`securityUpdateAttackChallengeMode`](docs/sdks/security/README.md#updateattackchallengemode) - Update Attack Challenge mode
- [`securityUpdateFirewallConfig`](docs/sdks/security/README.md#updatefirewallconfig) - Update Firewall Configuration
- [`securityUpdateTeamFirewallConfig`](docs/sdks/security/README.md#updateteamfirewallconfig) - Update Team Firewall Configuration
- [`storageCreateStorageStoresBlob`](docs/sdks/storage/README.md#createstoragestoresblob) - Create a Blob store
- [`storageDeleteStorageStoresBlobById`](docs/sdks/storage/README.md#deletestoragestoresblobbyid) - Delete a Blob store
- [`storageGetStorageStoresById`](docs/sdks/storage/README.md#getstoragestoresbyid) - Get a store
- [`teamsCreateTeam`](docs/sdks/teams/README.md#createteam) - Create a Team
- [`teamsDeleteMicrofrontendsGroup`](docs/sdks/teams/README.md#deletemicrofrontendsgroup) - Delete a microfrontends group
- [`teamsDeleteTeam`](docs/sdks/teams/README.md#deleteteam) - Delete a Team
- [`teamsDeleteTeamInviteCode`](docs/sdks/teams/README.md#deleteteaminvitecode) - Delete a Team invite code
- [`teamsGetTeam`](docs/sdks/teams/README.md#getteam) - Get a Team
- [`teamsGetTeamAccessRequest`](docs/sdks/teams/README.md#getteamaccessrequest) - Get access request status
- [`teamsGetTeamMembers`](docs/sdks/teams/README.md#getteammembers) - List team members
- [`teamsGetTeams`](docs/sdks/teams/README.md#getteams) - List all teams
- [`teamsInviteUserToTeam`](docs/sdks/teams/README.md#inviteusertoteam) - Invite a user
- [`teamsJoinTeam`](docs/sdks/teams/README.md#jointeam) - Join a team
- [`teamsPatchTeam`](docs/sdks/teams/README.md#patchteam) - Update a Team
- [`teamsPostTeamDsyncRoles`](docs/sdks/teams/README.md#postteamdsyncroles) - Update Team Directory Sync Role Mappings
- [`teamsRemoveTeamMember`](docs/sdks/teams/README.md#removeteammember) - Remove a Team Member
- [`teamsRequestAccessToTeam`](docs/sdks/teams/README.md#requestaccesstoteam) - Request access to a team
- [`teamsUpdateMicrofrontendsGroup`](docs/sdks/teams/README.md#updatemicrofrontendsgroup) - Update a microfrontends group
- [`teamsUpdateTeamMember`](docs/sdks/teams/README.md#updateteammember) - Update a Team Member
- [`userGetAuthUser`](docs/sdks/user/README.md#getauthuser) - Get the User
- [`userListEventTypes`](docs/sdks/user/README.md#listeventtypes) - List Event Types
- [`userListUserEvents`](docs/sdks/user/README.md#listuserevents) - List User Events
- [`userRequestDelete`](docs/sdks/user/README.md#requestdelete) - Delete User Account
- [`vcrAddRepositoryPermission`](docs/sdks/vcr/README.md#addrepositorypermission) - Add a repository permission
- [`vcrClearRepositoryPermissions`](docs/sdks/vcr/README.md#clearrepositorypermissions) - Clear all repository permissions
- [`vcrCreateByTeamSlugByProjectSlugByRepositoryNameBlobsUploads`](docs/sdks/vcr/README.md#createbyteamslugbyprojectslugbyrepositorynameblobsuploads) - Start a blob upload
- [`vcrCreateRepository`](docs/sdks/vcr/README.md#createrepository) - Create a repository
- [`vcrDeleteByTeamSlugByProjectSlugByRepositoryNameBlobsByDigest`](docs/sdks/vcr/README.md#deletebyteamslugbyprojectslugbyrepositorynameblobsbydigest) - Delete a blob
- [`vcrDeleteByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuid`](docs/sdks/vcr/README.md#deletebyteamslugbyprojectslugbyrepositorynameblobsuploadsbyuuid) - Cancel a blob upload
- [`vcrDeleteByTeamSlugByProjectSlugByRepositoryNameManifestsByReference`](docs/sdks/vcr/README.md#deletebyteamslugbyprojectslugbyrepositorynamemanifestsbyreference) - Delete an image manifest
- [`vcrDeleteRepository`](docs/sdks/vcr/README.md#deleterepository) - Delete a repository
- [`vcrDeleteRepositoryImage`](docs/sdks/vcr/README.md#deleterepositoryimage) - Delete a repository image
- [`vcrGetByTeamSlugByProjectSlugByRepositoryNameBlobsByDigest`](docs/sdks/vcr/README.md#getbyteamslugbyprojectslugbyrepositorynameblobsbydigest) - Download a blob
- [`vcrGetByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuid`](docs/sdks/vcr/README.md#getbyteamslugbyprojectslugbyrepositorynameblobsuploadsbyuuid) - Get blob upload status
- [`vcrGetByTeamSlugByProjectSlugByRepositoryNameManifestsByReference`](docs/sdks/vcr/README.md#getbyteamslugbyprojectslugbyrepositorynamemanifestsbyreference) - Pull an image manifest
- [`vcrGetByTeamSlugByProjectSlugByRepositoryNameTagsList`](docs/sdks/vcr/README.md#getbyteamslugbyprojectslugbyrepositorynametagslist) - List image tags
- [`vcrGetRepository`](docs/sdks/vcr/README.md#getrepository) - Get a repository
- [`vcrGetRepositoryImage`](docs/sdks/vcr/README.md#getrepositoryimage) - Get a repository image
- [`vcrGetRepositoryTag`](docs/sdks/vcr/README.md#getrepositorytag) - Get a repository tag
- [`vcrGetRoot`](docs/sdks/vcr/README.md#getroot) - Check registry API version support
- [`vcrHeadByTeamSlugByProjectSlugByRepositoryNameBlobsByDigest`](docs/sdks/vcr/README.md#headbyteamslugbyprojectslugbyrepositorynameblobsbydigest) - Check if a blob exists
- [`vcrHeadByTeamSlugByProjectSlugByRepositoryNameManifestsByReference`](docs/sdks/vcr/README.md#headbyteamslugbyprojectslugbyrepositorynamemanifestsbyreference) - Check if a manifest exists
- [`vcrListRepositories`](docs/sdks/vcr/README.md#listrepositories) - List repositories
- [`vcrListRepositoryImages`](docs/sdks/vcr/README.md#listrepositoryimages) - List repository images
- [`vcrListRepositoryPermissions`](docs/sdks/vcr/README.md#listrepositorypermissions) - List repository permissions
- [`vcrListRepositoryTags`](docs/sdks/vcr/README.md#listrepositorytags) - List repository tags
- [`vcrRemoveRepositoryPermission`](docs/sdks/vcr/README.md#removerepositorypermission) - Remove a repository permission
- [`vcrReplaceByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuid`](docs/sdks/vcr/README.md#replacebyteamslugbyprojectslugbyrepositorynameblobsuploadsbyuuid) - Complete a blob upload
- [`vcrReplaceByTeamSlugByProjectSlugByRepositoryNameManifestsByReference`](docs/sdks/vcr/README.md#replacebyteamslugbyprojectslugbyrepositorynamemanifestsbyreference) - Push an image manifest
- [`vcrUpdateByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuid`](docs/sdks/vcr/README.md#updatebyteamslugbyprojectslugbyrepositorynameblobsuploadsbyuuid) - Upload a blob chunk
- [`vercelCiCancelVercelCiInvocation`](docs/sdks/vercelci/README.md#cancelvercelciinvocation) - Cancel an in-progress Vercel CI invocation attempt
- [`vercelCiCreateVercelCiTaskAnalysis`](docs/sdks/vercelci/README.md#createvercelcitaskanalysis) - Start an asynchronous Vercel CI task analysis
- [`vercelCiCreateVercelCiTaskConfigurationPullRequest`](docs/sdks/vercelci/README.md#createvercelcitaskconfigurationpullrequest) - Create a GitHub pull request that adds Vercel CI tags for the completed analysis
- [`vercelCiGetVercelCiInvocation`](docs/sdks/vercelci/README.md#getvercelciinvocation) - Get a specific invocation attempt
- [`vercelCiGetVercelCiInvocationLogs`](docs/sdks/vercelci/README.md#getvercelciinvocationlogs) - Get log lines for an invocation attempt
- [`vercelCiGetVercelCiInvocationTree`](docs/sdks/vercelci/README.md#getvercelciinvocationtree) - Get an invocation with its jobs and tasks
- [`vercelCiGetVercelCiJobDefinition`](docs/sdks/vercelci/README.md#getvercelcijobdefinition) - Get a specific job definition
- [`vercelCiGetVercelCiJobRun`](docs/sdks/vercelci/README.md#getvercelcijobrun) - Get a specific job run attempt
- [`vercelCiGetVercelCiJobRunLogs`](docs/sdks/vercelci/README.md#getvercelcijobrunlogs) - Get log lines for a specific job run attempt
- [`vercelCiGetVercelCiRepositorySettings`](docs/sdks/vercelci/README.md#getvercelcirepositorysettings) - Get Vercel CI settings for a connected repository
- [`vercelCiGetVercelCiTaskAnalysis`](docs/sdks/vercelci/README.md#getvercelcitaskanalysis) - Get the current status of a Vercel CI task analysis
- [`vercelCiGetVercelCiTaskLogs`](docs/sdks/vercelci/README.md#getvercelcitasklogs) - Get log lines for the tasks of an invocation attempt
- [`vercelCiGetVercelCiTaskRunLogs`](docs/sdks/vercelci/README.md#getvercelcitaskrunlogs) - Get log lines for a specific task run attempt
- [`vercelCiListVercelCiBranches`](docs/sdks/vercelci/README.md#listvercelcibranches) - List Vercel CI branch suggestions for a team
- [`vercelCiListVercelCiInvocationAttempts`](docs/sdks/vercelci/README.md#listvercelciinvocationattempts) - List all attempts for an invocation
- [`vercelCiListVercelCiInvocations`](docs/sdks/vercelci/README.md#listvercelciinvocations) - List invocations for a team, optionally filtered by repository and invocation metadata
- [`vercelCiListVercelCiJobDefinitions`](docs/sdks/vercelci/README.md#listvercelcijobdefinitions) - List job definitions for an invocation attempt
- [`vercelCiListVercelCiJobRuns`](docs/sdks/vercelci/README.md#listvercelcijobruns) - List all runs for a job definition
- [`vercelCiListVercelCiTaskAnalysisTasks`](docs/sdks/vercelci/README.md#listvercelcitaskanalysistasks) - List discovered tasks for a completed Vercel CI task analysis
- [`vercelCiListVercelCiTaskDefinitions`](docs/sdks/vercelci/README.md#listvercelcitaskdefinitions) - List all task definitions for a job run
- [`vercelCiListVercelCiTaskRuns`](docs/sdks/vercelci/README.md#listvercelcitaskruns) - List task runs for a job run
- [`vercelCiRetryVercelCiInvocation`](docs/sdks/vercelci/README.md#retryvercelciinvocation) - Retry a terminal Vercel CI invocation attempt
- [`vercelCiSearchVercelCiLogs`](docs/sdks/vercelci/README.md#searchvercelcilogs) - Search the setup and task logs of several invocation attempts
- [`vercelCiStopVercelCiInvocation`](docs/sdks/vercelci/README.md#stopvercelciinvocation) - Stop an in-progress Vercel CI invocation attempt
- [`vercelCiUpdateVercelCiRepositorySettings`](docs/sdks/vercelci/README.md#updatevercelcirepositorysettings) - Enable or disable Vercel CI for a connected repository
- [`webAnalyticsAggregateEvents`](docs/sdks/webanalytics/README.md#aggregateevents) - Aggregates custom events
- [`webAnalyticsAggregatePageviews`](docs/sdks/webanalytics/README.md#aggregatepageviews) - Aggregates page views
- [`webAnalyticsCountEvents`](docs/sdks/webanalytics/README.md#countevents) - Counts custom events
- [`webAnalyticsCountPageviews`](docs/sdks/webanalytics/README.md#countpageviews) - Counts page views
- [`webhooksCreateWebhook`](docs/sdks/webhooks/README.md#createwebhook) - Creates a webhook
- [`webhooksDeleteWebhook`](docs/sdks/webhooks/README.md#deletewebhook) - Deletes a webhook
- [`webhooksGetWebhook`](docs/sdks/webhooks/README.md#getwebhook) - Get a webhook
- [`webhooksGetWebhooks`](docs/sdks/webhooks/README.md#getwebhooks) - Get a list of webhooks
- ~~[`checksCreateCheck`](docs/sdks/checks/README.md#createcheck)~~ - Deprecated: 
. Creates a new Check :warning: **Deprecated**
- ~~[`checksGetAllChecks`](docs/sdks/checks/README.md#getallchecks)~~ - Deprecated: 
. Retrieve a list of all checks :warning: **Deprecated**
- ~~[`checksGetCheck`](docs/sdks/checks/README.md#getcheck)~~ - Deprecated: 
. Get a single check :warning: **Deprecated**
- ~~[`checksRerequestCheck`](docs/sdks/checks/README.md#rerequestcheck)~~ - Deprecated: 
. Rerequest a check :warning: **Deprecated**
- ~~[`checksUpdateCheck`](docs/sdks/checks/README.md#updatecheck)~~ - Deprecated: 
. Update a check :warning: **Deprecated**
- ~~[`globalConfigGetEdgeConfigToken`](docs/sdks/globalconfig/README.md#getedgeconfigtoken)~~ - Deprecated: Use `GET /v1/global-config/:edgeConfigId/token` with the `x-vercel-global-config-token` header instead. Get Global Config token metadata :warning: **Deprecated**
- ~~[`logDrainsCreateConfigurableLogDrain`](docs/sdks/logdrains/README.md#createconfigurablelogdrain)~~ - Creates a Configurable Log Drain (deprecated) :warning: **Deprecated**
- ~~[`marketplaceUpdateResourceSecrets`](docs/sdks/marketplace/README.md#updateresourcesecrets)~~ - Deprecated: true. Update Resource Secrets (Deprecated) :warning: **Deprecated**
- ~~[`observabilityCreateObservabilityQuery`](docs/sdks/observability/README.md#createobservabilityquery)~~ - Deprecated: Use POST /v1/observability/metrics instead. Query observability metrics :warning: **Deprecated**
- ~~[`observabilityGetObservabilitySchema`](docs/sdks/observability/README.md#getobservabilityschema)~~ - Deprecated: Use GET /v1/observability/metrics/schema instead. List observability metrics schema :warning: **Deprecated**
- ~~[`observabilityGetObservabilitySchemaByMetricId`](docs/sdks/observability/README.md#getobservabilityschemabymetricid)~~ - Deprecated: Use GET /v1/observability/metrics/schema instead. Get observability metric schema detail :warning: **Deprecated**
- ~~[`sandboxesDeleteDrive`](docs/sdks/sandboxes/README.md#deletedrive)~~ - Deprecated: Use DELETE /v1/drives/:nameOrId. Requires the read-write:drive app scope instead of read-write:sandbox, and drive:delete instead of vercelRun:delete.
Emits drive-deleted activity events instead of sandbox-drive-deleted. Delete a drive :warning: **Deprecated**
- ~~[`sandboxesForkDrive`](docs/sdks/sandboxes/README.md#forkdrive)~~ - Deprecated: Use POST /v1/drives/:name/fork. Requires the read-write:drive app scope instead of read-write:sandbox, and drive:read and drive:create instead of vercelRun:read and vercelRun:create.
Emits drive-created activity events instead of sandbox-drive-created. Fork a drive :warning: **Deprecated**
- ~~[`sandboxesGetDrive`](docs/sdks/sandboxes/README.md#getdrive)~~ - Deprecated: Use GET /v1/drives/:nameOrId. Requires the read:drive app scope instead of read:sandbox, and drive:read instead of vercelRun:read. Get a drive :warning: **Deprecated**
- ~~[`sandboxesGetOrCreateDrive`](docs/sdks/sandboxes/README.md#getorcreatedrive)~~ - Deprecated: Use POST /v1/drives/:name. Requires the read-write:drive app scope instead of read-write:sandbox, and drive:create instead of vercelRun:create.
Emits drive-created activity events instead of sandbox-drive-created. Get or create a drive :warning: **Deprecated**
- ~~[`sandboxesListDrives`](docs/sdks/sandboxes/README.md#listdrives)~~ - Deprecated: Use GET /v1/drives. Requires the read:drive app scope instead of read:sandbox, and drive:list instead of vercelRun:read. List drives :warning: **Deprecated**

</details>
<!-- End Standalone functions [standalone-funcs] -->

<!-- Start File uploads [file-upload] -->
## File uploads

Certain SDK methods accept files as part of a multi-part request. It is possible and typically recommended to upload files as a stream rather than reading the entire contents into memory. This avoids excessive memory consumption and potentially crashing with out-of-memory errors when working with very large files. The following example demonstrates how to attach a file stream to a request.

> [!TIP]
>
> Depending on your JavaScript runtime, there are convenient utilities that return a handle to a file without reading the entire contents into memory:
>
> - **Node.js v20+:** Since v20, Node.js comes with a native `openAsBlob` function in [`node:fs`](https://nodejs.org/docs/latest-v20.x/api/fs.html#fsopenasblobpath-options).
> - **Bun:** The native [`Bun.file`](https://bun.sh/docs/api/file-io#reading-files-bun-file) function produces a file handle that can be used for streaming file uploads.
> - **Browsers:** All supported browsers return an instance to a [`File`](https://developer.mozilla.org/en-US/docs/Web/API/File) when reading the value from an `<input type="file">` element.
> - **Node.js v18:** A file stream can be created using the `fileFrom` helper from [`fetch-blob/from.js`](https://www.npmjs.com/package/fetch-blob).

```typescript
import { Vercel } from "@vercel/sdk";
import { openAsBlob } from "node:fs";

const vercel = new Vercel({
  bearerToken: "<YOUR_BEARER_TOKEN_HERE>",
});

async function run() {
  const result = await vercel.artifacts.uploadArtifact({
    contentLength: 3848.22,
    xArtifactDuration: 400,
    xArtifactClientCi: "VERCEL",
    xArtifactClientInteractive: 0,
    xArtifactTag: "Tc0BmHvJYMIYJ62/zx87YqO0Flxk+5Ovip25NY825CQ=",
    hash: "12HKQaOmR5t5Uy6vdcQsNIiZgHGB",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
    requestBody: await openAsBlob("example.file"),
  });

  console.log(result);
}

run();

```
<!-- End File uploads [file-upload] -->

<!-- Start Retries [retries] -->
## Retries

Some of the endpoints in this SDK support retries.  If you use the SDK without any configuration, it will fall back to the default retry strategy provided by the API.  However, the default retry strategy can be overridden on a per-operation basis, or across the entire SDK.

To change the default retry strategy for a single API call, simply provide a retryConfig object to the call:
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel();

async function run() {
  const result = await vercel.replaceDomainsByDomainRecords({
    domain: "example.com",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  }, {
    retries: {
      strategy: "backoff",
      backoff: {
        initialInterval: 1,
        maxInterval: 50,
        exponent: 1.1,
        maxElapsedTime: 100,
      },
      retryConnectionErrors: false,
    },
  });

  console.log(result);
}

run();

```

If you'd like to override the default retry strategy for all operations that support retries, you can provide a retryConfig at SDK initialization:
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  retryConfig: {
    strategy: "backoff",
    backoff: {
      initialInterval: 1,
      maxInterval: 50,
      exponent: 1.1,
      maxElapsedTime: 100,
    },
    retryConnectionErrors: false,
  },
});

async function run() {
  const result = await vercel.replaceDomainsByDomainRecords({
    domain: "example.com",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });

  console.log(result);
}

run();

```
<!-- End Retries [retries] -->

<!-- Start Error Handling [errors] -->
## Error Handling

[`VercelError`](./src/models/vercelerror.ts) is the base class for all HTTP error responses. It has the following properties:

| Property            | Type       | Description                                                                             |
| ------------------- | ---------- | --------------------------------------------------------------------------------------- |
| `error.message`     | `string`   | Error message                                                                           |
| `error.statusCode`  | `number`   | HTTP response status code eg `404`                                                      |
| `error.headers`     | `Headers`  | HTTP response headers                                                                   |
| `error.body`        | `string`   | HTTP body. Can be empty string if no body is returned.                                  |
| `error.rawResponse` | `Response` | Raw HTTP response                                                                       |
| `error.data$`       |            | Optional. Some errors may contain structured data. [See Error Classes](#error-classes). |

### Example
```typescript
import { Vercel } from "@vercel/sdk";
import { CreateApiKeysResponseResponseBody } from "@vercel/sdk/models/createapikeysop.js";
import { VercelError } from "@vercel/sdk/models/vercelerror.js.js";

const vercel = new Vercel();

async function run() {
  try {
    const result = await vercel.createApiKeys({
      purpose: "<value>",
      projectId: "prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB",
      name: "API Key for App 123",
    });

    console.log(result);
  } catch (error) {
    // The base class for HTTP error responses
    if (error instanceof VercelError) {
      console.log(error.message);
      console.log(error.statusCode);
      console.log(error.body);
      console.log(error.headers);

      // Depending on the method different errors may be thrown
      if (error instanceof CreateApiKeysResponseResponseBody) {
        console.log(error.data$.error); // models.CreateApiKeysError
      }
    }
  }
}

run();

```

### Error Classes
**Primary error:**
* [`VercelError`](./src/models/vercelerror.ts): The base class for HTTP error responses.

<details><summary>Less common errors (143)</summary>

<br />

**Network errors:**
* [`ConnectionError`](./src/models/httpclienterrors.ts): HTTP client was unable to make a request to a server.
* [`RequestTimeoutError`](./src/models/httpclienterrors.ts): HTTP request timed out due to an AbortSignal signal.
* [`RequestAbortedError`](./src/models/httpclienterrors.ts): HTTP request was aborted by the client.
* [`InvalidRequestError`](./src/models/httpclienterrors.ts): Any input used to create a request is invalid.
* [`UnexpectedClientError`](./src/models/httpclienterrors.ts): Unrecognised or unexpected error.


**Inherit from [`VercelError`](./src/models/vercelerror.ts)**:
* [`HttpApiDecodeError`](./src/models/httpapidecodeerror.ts): The request did not match the expected schema. Status code `400`. Applicable to 19 of 544 methods.*
* [`Unauthorized`](./src/models/unauthorized.ts): Unauthorized. Status code `401`. Applicable to 19 of 544 methods.*
* [`NotAuthorizedForScope`](./src/models/notauthorizedforscope.ts): Status code `403`. Applicable to 19 of 544 methods.*
* [`TooManyRequests`](./src/models/toomanyrequests.ts): TooManyRequests. Status code `429`. Applicable to 19 of 544 methods.*
* [`InternalServerError`](./src/models/internalservererror.ts): InternalServerError. Status code `500`. Applicable to 19 of 544 methods.*
* [`ConnectError`](./src/models/connecterror.ts): Error response returned by a Connect API operation. Applicable to 10 of 544 methods.*
* [`Forbidden`](./src/models/forbidden.ts): Status code `403`. Applicable to 10 of 544 methods.*
* [`TldNotSupported`](./src/models/tldnotsupported.ts): The TLD is not currently supported. Status code `400`. Applicable to 8 of 544 methods.*
* [`DomainTooShort`](./src/models/domaintooshort.ts): The domain name (excluding the TLD) is too short. Status code `400`. Applicable to 6 of 544 methods.*
* [`ObservabilityApiErrorResponse`](./src/models/observabilityapierrorresponse.ts): The request is invalid. When present, `error.issues` identifies invalid fields by their dot-separated paths, and `error.message` summarizes the first one. Applicable to 6 of 544 methods.*
* [`BadRequest`](./src/models/badrequest.ts): There was something wrong with the request. Status code `400`. Applicable to 5 of 544 methods.*
* [`DomainNotRegistered`](./src/models/domainnotregistered.ts): The domain is not registered with Vercel. Status code `400`. Applicable to 5 of 544 methods.*
* [`DomainNotFound`](./src/models/domainnotfound.ts): The domain was not found in our system. Status code `404`. Applicable to 5 of 544 methods.*
* [`ExpectedPriceMismatch`](./src/models/expectedpricemismatch.ts): The expected price passed does not match the actual price. Status code `400`. Applicable to 4 of 544 methods.*
* [`DomainNotAvailable`](./src/models/domainnotavailable.ts): The domain is not available. Status code `400`. Applicable to 4 of 544 methods.*
* [`NotFound`](./src/models/notfound.ts): NotFound. Status code `404`. Applicable to 3 of 544 methods.*
* [`OrderTooExpensive`](./src/models/ordertooexpensive.ts): The total price of the order is too high. Status code `400`. Applicable to 2 of 544 methods.*
* [`InvalidAdditionalContactInfo`](./src/models/invalidadditionalcontactinfo.ts): Additional contact information provided for the TLD is invalid. Status code `400`. Applicable to 2 of 544 methods.*
* [`AdditionalContactInfoRequired`](./src/models/additionalcontactinforequired.ts): Additional contact information is required for the TLD. Status code `400`. Applicable to 2 of 544 methods.*
* [`EmojiTldNotSupported`](./src/models/emojitldnotsupported.ts): The TLD does not support emoji domain names. Status code `400`. Applicable to 2 of 544 methods.*
* [`LanguageCodeRequired`](./src/models/languagecoderequired.ts): A language code is required for punycode domains. Status code `400`. Applicable to 2 of 544 methods.*
* [`TooManyDomains`](./src/models/toomanydomains.ts): The number of domains in the order is too high. Status code `400`. Applicable to 1 of 544 methods.*
* [`DuplicateDomains`](./src/models/duplicatedomains.ts): Duplicate domains were provided. Status code `400`. Applicable to 1 of 544 methods.*
* [`DomainAlreadyOwned`](./src/models/domainalreadyowned.ts): The domain is already owned by another team or user. Status code `400`. Applicable to 1 of 544 methods.*
* [`DNSSECEnabled`](./src/models/dnssecenabled.ts): The operation cannot be completed because DNSSEC is enabled for the domain. Status code `400`. Applicable to 1 of 544 methods.*
* [`DomainAlreadyRenewing`](./src/models/domainalreadyrenewing.ts): The domain is already renewing. Status code `400`. Applicable to 1 of 544 methods.*
* [`DomainNotRenewable`](./src/models/domainnotrenewable.ts): The domain is not renewable. Status code `400`. Applicable to 1 of 544 methods.*
* [`BoughtTooRecently`](./src/models/boughttoorecently.ts): The domain was bought too recently to determine verification status. Status code `400`. Applicable to 1 of 544 methods.*
* [`CreateApiKeysResponseResponseBody`](./src/models/createapikeysresponseresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`UpdateApiKeyQuotaAiGatewayResponseBody`](./src/models/updateapikeyquotaaigatewayresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`GetVercelCiRepositorySettingsVercelCiResponseBody`](./src/models/getvercelcirepositorysettingsvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`UpdateVercelCiRepositorySettingsVercelCiResponseBody`](./src/models/updatevercelcirepositorysettingsvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`ListVercelCiInvocationsVercelCiResponseBody`](./src/models/listvercelciinvocationsvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`ListVercelCiBranchesVercelCiResponseBody`](./src/models/listvercelcibranchesvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`CreateVercelCiTaskAnalysisVercelCiResponseBody`](./src/models/createvercelcitaskanalysisvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`GetVercelCiTaskAnalysisVercelCiResponseBody`](./src/models/getvercelcitaskanalysisvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`CreateVercelCiTaskConfigurationPullRequestVercelCiResponseBody`](./src/models/createvercelcitaskconfigurationpullrequestvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`ListVercelCiTaskAnalysisTasksVercelCiResponseBody`](./src/models/listvercelcitaskanalysistasksvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`ListVercelCiInvocationAttemptsVercelCiResponseBody`](./src/models/listvercelciinvocationattemptsvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`GetVercelCiInvocationTreeVercelCiResponseBody`](./src/models/getvercelciinvocationtreevercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`GetVercelCiInvocationVercelCiResponseBody`](./src/models/getvercelciinvocationvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`RetryVercelCiInvocationVercelCiResponseBody`](./src/models/retryvercelciinvocationvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`CancelVercelCiInvocationVercelCiResponseBody`](./src/models/cancelvercelciinvocationvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`StopVercelCiInvocationVercelCiResponseBody`](./src/models/stopvercelciinvocationvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`ListVercelCiJobDefinitionsVercelCiResponseBody`](./src/models/listvercelcijobdefinitionsvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`GetVercelCiJobDefinitionVercelCiResponseBody`](./src/models/getvercelcijobdefinitionvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`ListVercelCiJobRunsVercelCiResponseBody`](./src/models/listvercelcijobrunsvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`GetVercelCiJobRunVercelCiResponseBody`](./src/models/getvercelcijobrunvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`ListVercelCiTaskDefinitionsVercelCiResponseBody`](./src/models/listvercelcitaskdefinitionsvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`ListVercelCiTaskRunsVercelCiResponseBody`](./src/models/listvercelcitaskrunsvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`GetVercelCiInvocationLogsVercelCiResponseBody`](./src/models/getvercelciinvocationlogsvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`GetVercelCiTaskLogsVercelCiResponseBody`](./src/models/getvercelcitasklogsvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`SearchVercelCiLogsVercelCiResponseBody`](./src/models/searchvercelcilogsvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`GetVercelCiJobRunLogsVercelCiResponseBody`](./src/models/getvercelcijobrunlogsvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`GetVercelCiTaskRunLogsVercelCiResponseBody`](./src/models/getvercelcitaskrunlogsvercelciresponsebody.ts): The request is not authorized. Status code `401`. Applicable to 1 of 544 methods.*
* [`CreateApiKeysResponse403ResponseBody`](./src/models/createapikeysresponse403responsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`UpdateApiKeyQuotaAiGatewayResponseResponseBody`](./src/models/updateapikeyquotaaigatewayresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`GetVercelCiRepositorySettingsVercelCiResponseResponseBody`](./src/models/getvercelcirepositorysettingsvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`UpdateVercelCiRepositorySettingsVercelCiResponseResponseBody`](./src/models/updatevercelcirepositorysettingsvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`ListVercelCiInvocationsVercelCiResponseResponseBody`](./src/models/listvercelciinvocationsvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`ListVercelCiBranchesVercelCiResponseResponseBody`](./src/models/listvercelcibranchesvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`CreateVercelCiTaskAnalysisVercelCiResponseResponseBody`](./src/models/createvercelcitaskanalysisvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`GetVercelCiTaskAnalysisVercelCiResponseResponseBody`](./src/models/getvercelcitaskanalysisvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`CreateVercelCiTaskConfigurationPullRequestVercelCiResponseResponseBody`](./src/models/createvercelcitaskconfigurationpullrequestvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`ListVercelCiTaskAnalysisTasksVercelCiResponseResponseBody`](./src/models/listvercelcitaskanalysistasksvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`ListVercelCiInvocationAttemptsVercelCiResponseResponseBody`](./src/models/listvercelciinvocationattemptsvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`GetVercelCiInvocationTreeVercelCiResponseResponseBody`](./src/models/getvercelciinvocationtreevercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`GetVercelCiInvocationVercelCiResponseResponseBody`](./src/models/getvercelciinvocationvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`RetryVercelCiInvocationVercelCiResponseResponseBody`](./src/models/retryvercelciinvocationvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`CancelVercelCiInvocationVercelCiResponseResponseBody`](./src/models/cancelvercelciinvocationvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`StopVercelCiInvocationVercelCiResponseResponseBody`](./src/models/stopvercelciinvocationvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`ListVercelCiJobDefinitionsVercelCiResponseResponseBody`](./src/models/listvercelcijobdefinitionsvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`GetVercelCiJobDefinitionVercelCiResponseResponseBody`](./src/models/getvercelcijobdefinitionvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`ListVercelCiJobRunsVercelCiResponseResponseBody`](./src/models/listvercelcijobrunsvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`GetVercelCiJobRunVercelCiResponseResponseBody`](./src/models/getvercelcijobrunvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`ListVercelCiTaskDefinitionsVercelCiResponseResponseBody`](./src/models/listvercelcitaskdefinitionsvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`ListVercelCiTaskRunsVercelCiResponseResponseBody`](./src/models/listvercelcitaskrunsvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`GetVercelCiInvocationLogsVercelCiResponseResponseBody`](./src/models/getvercelciinvocationlogsvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`GetVercelCiTaskLogsVercelCiResponseResponseBody`](./src/models/getvercelcitasklogsvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`SearchVercelCiLogsVercelCiResponseResponseBody`](./src/models/searchvercelcilogsvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`GetVercelCiJobRunLogsVercelCiResponseResponseBody`](./src/models/getvercelcijobrunlogsvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`GetVercelCiTaskRunLogsVercelCiResponseResponseBody`](./src/models/getvercelcitaskrunlogsvercelciresponseresponsebody.ts): . Status code `403`. Applicable to 1 of 544 methods.*
* [`DomainCannotBeTransferedOutUntil`](./src/models/domaincannotbetransferedoutuntil.ts): The domain cannot be transfered out until the specified date. Status code `409`. Applicable to 1 of 544 methods.*
* [`CreateApiKeysResponse429ResponseBody`](./src/models/createapikeysresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`UpdateApiKeyQuotaAiGatewayResponse429ResponseBody`](./src/models/updateapikeyquotaaigatewayresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`GetVercelCiRepositorySettingsVercelCiResponse429ResponseBody`](./src/models/getvercelcirepositorysettingsvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`UpdateVercelCiRepositorySettingsVercelCiResponse429ResponseBody`](./src/models/updatevercelcirepositorysettingsvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`ListVercelCiInvocationsVercelCiResponse429ResponseBody`](./src/models/listvercelciinvocationsvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`ListVercelCiBranchesVercelCiResponse429ResponseBody`](./src/models/listvercelcibranchesvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`CreateVercelCiTaskAnalysisVercelCiResponse429ResponseBody`](./src/models/createvercelcitaskanalysisvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`GetVercelCiTaskAnalysisVercelCiResponse429ResponseBody`](./src/models/getvercelcitaskanalysisvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`CreateVercelCiTaskConfigurationPullRequestVercelCiResponse429ResponseBody`](./src/models/createvercelcitaskconfigurationpullrequestvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`ListVercelCiTaskAnalysisTasksVercelCiResponse429ResponseBody`](./src/models/listvercelcitaskanalysistasksvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`ListVercelCiInvocationAttemptsVercelCiResponse429ResponseBody`](./src/models/listvercelciinvocationattemptsvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`GetVercelCiInvocationTreeVercelCiResponse429ResponseBody`](./src/models/getvercelciinvocationtreevercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`GetVercelCiInvocationVercelCiResponse429ResponseBody`](./src/models/getvercelciinvocationvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`RetryVercelCiInvocationVercelCiResponse429ResponseBody`](./src/models/retryvercelciinvocationvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`CancelVercelCiInvocationVercelCiResponse429ResponseBody`](./src/models/cancelvercelciinvocationvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`StopVercelCiInvocationVercelCiResponse429ResponseBody`](./src/models/stopvercelciinvocationvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`ListVercelCiJobDefinitionsVercelCiResponse429ResponseBody`](./src/models/listvercelcijobdefinitionsvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`GetVercelCiJobDefinitionVercelCiResponse429ResponseBody`](./src/models/getvercelcijobdefinitionvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`ListVercelCiJobRunsVercelCiResponse429ResponseBody`](./src/models/listvercelcijobrunsvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`GetVercelCiJobRunVercelCiResponse429ResponseBody`](./src/models/getvercelcijobrunvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`ListVercelCiTaskDefinitionsVercelCiResponse429ResponseBody`](./src/models/listvercelcitaskdefinitionsvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`ListVercelCiTaskRunsVercelCiResponse429ResponseBody`](./src/models/listvercelcitaskrunsvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`GetVercelCiInvocationLogsVercelCiResponse429ResponseBody`](./src/models/getvercelciinvocationlogsvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`GetVercelCiTaskLogsVercelCiResponse429ResponseBody`](./src/models/getvercelcitasklogsvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`SearchVercelCiLogsVercelCiResponse429ResponseBody`](./src/models/searchvercelcilogsvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`GetVercelCiJobRunLogsVercelCiResponse429ResponseBody`](./src/models/getvercelcijobrunlogsvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`GetVercelCiTaskRunLogsVercelCiResponse429ResponseBody`](./src/models/getvercelcitaskrunlogsvercelciresponse429responsebody.ts): . Status code `429`. Applicable to 1 of 544 methods.*
* [`CreateApiKeysResponse500ResponseBody`](./src/models/createapikeysresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`UpdateApiKeyQuotaAiGatewayResponse500ResponseBody`](./src/models/updateapikeyquotaaigatewayresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`GetVercelCiRepositorySettingsVercelCiResponse500ResponseBody`](./src/models/getvercelcirepositorysettingsvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`UpdateVercelCiRepositorySettingsVercelCiResponse500ResponseBody`](./src/models/updatevercelcirepositorysettingsvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`ListVercelCiInvocationsVercelCiResponse500ResponseBody`](./src/models/listvercelciinvocationsvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`ListVercelCiBranchesVercelCiResponse500ResponseBody`](./src/models/listvercelcibranchesvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`CreateVercelCiTaskAnalysisVercelCiResponse500ResponseBody`](./src/models/createvercelcitaskanalysisvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`GetVercelCiTaskAnalysisVercelCiResponse500ResponseBody`](./src/models/getvercelcitaskanalysisvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`CreateVercelCiTaskConfigurationPullRequestVercelCiResponse500ResponseBody`](./src/models/createvercelcitaskconfigurationpullrequestvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`ListVercelCiTaskAnalysisTasksVercelCiResponse500ResponseBody`](./src/models/listvercelcitaskanalysistasksvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`ListVercelCiInvocationAttemptsVercelCiResponse500ResponseBody`](./src/models/listvercelciinvocationattemptsvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`GetVercelCiInvocationTreeVercelCiResponse500ResponseBody`](./src/models/getvercelciinvocationtreevercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`GetVercelCiInvocationVercelCiResponse500ResponseBody`](./src/models/getvercelciinvocationvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`RetryVercelCiInvocationVercelCiResponse500ResponseBody`](./src/models/retryvercelciinvocationvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`CancelVercelCiInvocationVercelCiResponse500ResponseBody`](./src/models/cancelvercelciinvocationvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`StopVercelCiInvocationVercelCiResponse500ResponseBody`](./src/models/stopvercelciinvocationvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`ListVercelCiJobDefinitionsVercelCiResponse500ResponseBody`](./src/models/listvercelcijobdefinitionsvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`GetVercelCiJobDefinitionVercelCiResponse500ResponseBody`](./src/models/getvercelcijobdefinitionvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`ListVercelCiJobRunsVercelCiResponse500ResponseBody`](./src/models/listvercelcijobrunsvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`GetVercelCiJobRunVercelCiResponse500ResponseBody`](./src/models/getvercelcijobrunvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`ListVercelCiTaskDefinitionsVercelCiResponse500ResponseBody`](./src/models/listvercelcitaskdefinitionsvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`ListVercelCiTaskRunsVercelCiResponse500ResponseBody`](./src/models/listvercelcitaskrunsvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`GetVercelCiInvocationLogsVercelCiResponse500ResponseBody`](./src/models/getvercelciinvocationlogsvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`GetVercelCiTaskLogsVercelCiResponse500ResponseBody`](./src/models/getvercelcitasklogsvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`SearchVercelCiLogsVercelCiResponse500ResponseBody`](./src/models/searchvercelcilogsvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`GetVercelCiJobRunLogsVercelCiResponse500ResponseBody`](./src/models/getvercelcijobrunlogsvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`GetVercelCiTaskRunLogsVercelCiResponse500ResponseBody`](./src/models/getvercelcitaskrunlogsvercelciresponse500responsebody.ts): . Status code `500`. Applicable to 1 of 544 methods.*
* [`ResponseValidationError`](./src/models/responsevalidationerror.ts): Type mismatch between the data returned from the server and the structure expected by the SDK. See `error.rawValue` for the raw value and `error.pretty()` for a nicely formatted multi-line string.

</details>

\* Check [the method documentation](#available-resources-and-operations) to see if the error is applicable.
<!-- End Error Handling [errors] -->

<!-- Start Server Selection [server] -->
## Server Selection

### Override Server URL Per-Client

The default server can be overridden globally by passing a URL to the `serverURL: string` optional parameter when initializing the SDK client instance. For example:
```typescript
import { Vercel } from "@vercel/sdk";

const vercel = new Vercel({
  serverURL: "https://api.vercel.com",
});

async function run() {
  const result = await vercel.replaceDomainsByDomainRecords({
    domain: "example.com",
    teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
    slug: "my-team-url-slug",
  });

  console.log(result);
}

run();

```
<!-- End Server Selection [server] -->

<!-- Start Custom HTTP Client [http-client] -->
## Custom HTTP Client

The TypeScript SDK makes API calls using an `HTTPClient` that wraps the native
[Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API). This
client is a thin wrapper around `fetch` and provides the ability to attach hooks
around the request lifecycle that can be used to modify the request or handle
errors and response.

The `HTTPClient` constructor takes an optional `fetcher` argument that can be
used to integrate a third-party HTTP client or when writing tests to mock out
the HTTP client and feed in fixtures.

The following example shows how to:
- route requests through a proxy server using [undici](https://www.npmjs.com/package/undici)'s ProxyAgent
- use the `"beforeRequest"` hook to add a custom header and a timeout to requests
- use the `"requestError"` hook to log errors

```typescript
import { Vercel } from "@vercel/sdk";
import { ProxyAgent } from "undici";
import { HTTPClient } from "@vercel/sdk/lib/http";

const dispatcher = new ProxyAgent("http://proxy.example.com:8080");

const httpClient = new HTTPClient({
  // 'fetcher' takes a function that has the same signature as native 'fetch'.
  fetcher: (input, init) =>
    // 'dispatcher' is specific to undici and not part of the standard Fetch API.
    fetch(input, { ...init, dispatcher } as RequestInit),
});

httpClient.addHook("beforeRequest", (request) => {
  const nextRequest = new Request(request, {
    signal: request.signal || AbortSignal.timeout(5000)
  });

  nextRequest.headers.set("x-custom-header", "custom value");

  return nextRequest;
});

httpClient.addHook("requestError", (error, request) => {
  console.group("Request Error");
  console.log("Reason:", `${error}`);
  console.log("Endpoint:", `${request.method} ${request.url}`);
  console.groupEnd();
});

const sdk = new Vercel({ httpClient: httpClient });
```
<!-- End Custom HTTP Client [http-client] -->

<!-- Start Debugging [debug] -->
## Debugging

You can setup your SDK to emit debug logs for SDK requests and responses.

You can pass a logger that matches `console`'s interface as an SDK option.

> [!WARNING]
> Beware that debug logging will reveal secrets, like API tokens in headers, in log messages printed to a console or files. It's recommended to use this feature only during local development and not in production.

```typescript
import { Vercel } from "@vercel/sdk";

const sdk = new Vercel({ debugLogger: console });
```
<!-- End Debugging [debug] -->

<!-- Placeholder for Future Speakeasy SDK Sections -->

# Development

## Maturity

This SDK is in beta, and there may be breaking changes between versions without a major version update. Therefore, we recommend pinning usage
to a specific package version. This way, you can install the same version each time without breaking changes unless you are intentionally
looking for the latest version.

## Contributions

While we value open-source contributions to this SDK, this library is generated programmatically. Any manual changes added to internal files will be overwritten on the next generation. 
We look forward to hearing your feedback. Feel free to open a PR or an issue with a proof of concept and we'll do our best to include it in a future release. 

### SDK Created by [Speakeasy](https://www.speakeasy.com/?utm_source=@vercel/sdk&utm_campaign=typescript)
