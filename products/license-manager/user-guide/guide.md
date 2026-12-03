<!-- page: overview | standard -->
# Ditto License Manager

## User Guide

Create, check and distribute Ditto licenses from a locally hosted web application.

**Review Draft 01 · 3 December 2026**  
Prepared against the License Manager 2.0.0 source. Screen labels may differ between builds.

:::panel
**About the examples** Every license, organization name and QR code shown in this guide uses fictional documentation data. No issued Offline License Token is used. Do not scan these images to provision a device.
:::

### Start here

If the application is already running, start with [Unlock and navigate](#navigation). If you received a delivery bundle, follow [Start the delivered application](#startup) first.

| Task | Page |
| --- | --- |
| Understand ODLs, PDLs and safe handling | [[page:before-you-begin]] |
| Unlock and navigate | [[page:navigation]] |
| Load an organization license | [[page:organization-license]] |
| Create a SharedKey PDL | [[page:create-pdl]] |
| Choose another identity type | [[page:identity-options]] |
| Prepare QR codes and use Quick QR | [[page:qr-options]] |
| Download and hand off a license | [[page:handoff]] |
| Inspect a file, image or string | [[page:inspect]] |
| Refresh or clone a PDL | [[page:refresh]] |
| Track handoff and manage stored licenses | [[page:activity]] |
| Start the delivered application | [[page:startup]] |
| Back up and troubleshoot | [[page:recovery]] |

<!-- page: before-you-begin | standard -->
# 1 Before you begin

Use this guide if you are responsible for preparing licenses and handing them to device users. You need the application password and either a matching organization license file pair or an issued Offline License Token.

### Know the three terms

| Term | Meaning |
| --- | --- |
| OLT | **Offline License Token.** Issued by Ditto and used when creating an ODL. Obtain it from your Ditto representative or authorized issuer. |
| ODL | **Organization Ditto License.** The master license from which you create PDLs. It carries the organization, peer allowance, expiry, products, features and OLT. Its transferable files are a matching `.odl` and `.key` pair. |
| PDL | **Peer Ditto License.** The artifact supplied to a consuming application. It contains the license information and identity configuration. Export it as a `.pdl`, a QR image or an ATAK `.pref` file. |

### Agree the intended mesh before issuing

For a SharedKey deployment, agree the **App ID and Shared Key** with the deployment owner. Devices intended to join the same mesh need compatible identity settings. Creating a new PDL with newly generated defaults creates a new App ID and key; independently generated defaults should not be assumed to join an existing mesh.

The ODL's peer allowance is carried into PDLs. The number of PDL rows in the library is a record of artifacts created here; it is not a live count of connected devices or proof of available entitlement.

:::panel
**Handle exported artifacts as credentials.** A SharedKey PDL and its QR contain mesh credentials. QR passcode protection applies only to the QR channel. The `.pdl`, copied string and `.pref` remain unencrypted credential artifacts. Limit delivery to the intended users or managed devices, using your organization's device-management service or a file-sharing service restricted to named recipients.
:::

Keep the `.key` file separate from the encrypted `.odl` when transferring an organization license. The application's database contains tokens, keys and exported license material; protect its backups too.

### Deliver files to managed devices

PDL files can also be distributed through mobile device management (MDM), such as **Watchtower**, to automatically place the files on assigned devices. Have the MDM administrator configure the destination and any import or application settings required by the target product. Test delivery and license activation on a representative device before deploying to the fleet. License Manager exports the file; the MDM service performs delivery. File placement alone does not confirm that the consuming application has loaded the license.

**Typical workflow** Import or create an ODL → confirm the active ODL → create a PDL → inspect the result → hand it off → verify it on the target application → mark the handoff as deployed.

<!-- page: navigation | standard -->
# 2 Unlock and navigate

1. Open the address supplied by the person running the application. For a local delivery bundle, this is normally `http://127.0.0.1:3000`.
2. Enter the **App Password** and select **Access Ditto**. The **PDL Library** opens.
3. Check the **Active ODL** card in the sidebar before creating a license. If none is loaded, continue to [Load an organization license](#organization-license).

![PDL Library with two fictional records, the workflow sidebar and the active organization license card.](assets/pdl-library.png)

:::caption
Figure 1. The library is your starting point. The yellow strip identifies documentation-only data.
:::

| Navigation | Use it to |
| --- | --- |
| PDL Library | Find stored PDLs, change views, filter and open license details. |
| Create PDL | Choose an identity and generate a PDL from an ODL. |
| Inspect PDL | Check a file, QR image or pasted string without adding it to the library. |
| ODLs | Import, create, select or remove organization licenses. |
| Activity | View created/refreshed records, record deployment and export CSV. |
| Settings | Review storage information, appearance and diagnostics information. |

Use **Lock session** at the bottom of the sidebar when finished. The next user needs the application password to unlock the browser session.

<!-- page: organization-license | standard -->
# 3 Load an organization license

![ODL Manager showing a fictional active organization license and its associated peer licenses.](assets/odl-manager.png)

### Import a delivered ODL

1. Open **ODLs**, then **Import ODL**.
2. Select the delivered `.odl` file and its matching `.key` file.
3. Select **Import ODL**. The app decrypts and checks the pair, rejects duplicates, saves the organization license and makes it active.
4. Confirm the organization, expiry and products. The active organization also appears in the sidebar.

**Expected result** The imported ODL is listed and available to Create PDL and Quick QR. To use a different stored ODL, select **Set active** on its card.

### Create an ODL from an issued token

If you are authorized to create organization licenses, select **New ODL**. Enter the organization name, authorized peer count and lifetime of 1–365 days. Add the agreed products and features, then paste the **issued Offline License Token**. Select **Generate ODL** and confirm the resulting fields.

Do not use **Regenerate** as a substitute for an issued OLT. A generated placeholder can satisfy format checks without conferring an entitlement. Use the values authorized for the customer; form limits do not establish contractual entitlement.

From the ODL detail, **Download .odl** and **Download .key** export the matching pair. Treat both as sensitive and transfer the key separately.

<!-- page: create-pdl | standard -->
# 4 Create a SharedKey PDL

![Create PDL showing the source organization license, identity choices and license detail fields.](assets/create-pdl.png)

1. Open **Create PDL** and check the **Source** ODL. Return to ODLs and change the active ODL if needed.
2. Select **Edge · SharedKey** for a deployment using an offline shared identity.
3. Confirm the organization, choose an expiry on or before the ODL expiry, and enter a useful **Label / Note**, such as the device or handoff reference. Products are inherited from the ODL.
4. In the SharedKey settings, use the deployment's agreed **App ID** and **Shared Key**. Use generated defaults when deliberately creating a new mesh identity. Both fields are editable; keep the key confidential.
5. Review [QR options](#qr-options), then select **Create PDL** at the bottom of the form.
6. Check the saved result's organization, label, identity and expiry before exporting it.

**Expected result** A new library record and a QR image are saved. The form's preview does not issue a license; creation occurs when you submit it.

:::panel
**Same mesh, additional artifact:** preserve the agreed App ID and Shared Key. Changing either can separate the new device from the intended mesh. A different label alone does not create a different mesh.
:::

<!-- page: identity-options | standard -->
# 5 Choose another identity type

Use the identity specified by the deployment owner. The form changes to show the fields needed for that identity. Confirm that the consuming product and version support it before distribution.

| Form choice | When to use it | Prepare before creation |
| --- | --- | --- |
| Edge · SharedKey | Shared identity for disconnected operation. | Agreed App ID and Shared Key, or approval to create a new identity. |
| Edge + OIDC · SharedKey | SharedKey identity with mesh selection based on a user's identity-provider groups. | Shared key, mesh namespace, OIDC connection and group-selection rules. |
| Enterprise · OnlineAuth | Deployment using an online authentication service. | App ID, authentication URL/provider and any WebSocket URL or OIDC settings required by the deployment. |
| Enterprise · Playground | Development or demonstration environment using Playground. | Playground App ID and the service details supplied for that environment. Do not use for production. |

### SharedKey with OIDC mesh selection

Enter the issuer URL, client ID, scopes and user login grant. The form offers `authorization_code`, `device_code` and `password`. Configure the **Groups claim** and either a group prefix or an explicit group list. The current form supports the Keycloak identity-provider family.

Keep the **Mesh namespace (App ID)**, shared key and group-selection configuration consistent across the intended deployment. This guide does not establish the target client's login, offline-session or multiple-group behavior; obtain those rules from the product deployment instructions.

### OnlineAuth and OIDC settings

Use the exact issuer, client ID, scopes and grant specified by your identity-provider administrator. Where configured, `client_credentials` requires a client secret and can carry an audience. A PDL containing a client secret is sensitive. Do not guess endpoint URLs or substitute an unrelated client registration.

**Check on a target device** A generated PDL confirms that the manager accepted its fields. Verify login and the intended mesh connection in the consuming application before issuing it more widely.

<!-- page: qr-options | standard -->
# 6 Prepare the QR code

In **Create PDL**, scroll to **QR Options** before submitting the form.

| Option | Operator guidance |
| --- | --- |
| Protect QR with passcode | Enter at least 8 characters. Share the passcode separately. Confirm the receiving application supports passcode-protected QR codes. |
| Error correction | The form offers **M · Digital** and **H · Print**. A denser code may need a larger display or print size. Test the final image on the intended scanner. |
| PNG size | Choose 512, 1024 or 2048 pixels to suit the distribution method. Preserve the whole image and its clear border. |
| Ditto branding / Context overlay | Controls the form's preview framing. From saved details, use **Show as branded card** and **Download branded PNG** for a composed image with context. |

:::panel
**Passcodes protect only the QR.** A protected QR uses a `DITTO:ENC:v1` payload. The app stores the encrypted QR image, but not the passcode. Downloaded `.pdl` files, copied PDL strings and ATAK `.pref` files remain unencrypted. A branded card does not add encryption.
:::

Keep the passcode in approved storage. If you lose it, the existing image cannot reveal it. Create a replacement artifact with a new passcode and redistribute it through your normal handoff process. Replacing a record or image does not remotely revoke a previously distributed credential.

### Quick QR

Use the library's **Quick QR** shortcut when you deliberately want a new SharedKey identity with minimal input.

1. Confirm the active ODL. Enter an organization override if needed, the expiry and a label.
2. Optionally select **Protect with passcode** and enter at least 8 characters.
3. Select **Generate & save**, then review and distribute the saved result.

Quick QR generates a new App ID and Shared Key each time. Use the full Create PDL form or a reviewed clone when you need an identity compatible with an existing mesh.

<!-- page: handoff | standard -->
# 7 Download and hand off a license

![Saved PDL detail showing the fictional QR, download actions, ATAK integration and deployment control.](assets/pdl-detail.png)

1. In **PDL Library**, open the intended record. Confirm its organization, identity, label and expiry.
2. Choose the format supported by the receiving product:

| Action | Result |
| --- | --- |
| Download QR PNG | The saved QR image. A passcode-protected record keeps its encrypted QR payload. |
| Show as branded card → Download branded PNG | QR image with organization and license context for easier identification. |
| Download .pdl | The encoded license text file, without QR passcode encryption. |
| Copy PDL string | The same unencrypted encoded license text for a supported text-entry workflow. |
| Show .pref XML / Save .pref | ATAK preferences carrying the identity under `ditto.identity.login`. Treat the file as a credential. |

3. Transfer the file through your organization's [managed device service](#before-you-begin) or a file link restricted to the recipient. For a protected QR, provide the passcode by a different method, such as a phone call; keep it out of the message containing the QR image.
4. Have the recipient follow the consuming product's import instructions and verify the intended mesh connection. Record the handoff with **Mark as deployed** when appropriate.

**Availability** **Save ATAK Data Package (.zip)** is disabled in this build. Use a supported export above. The License Manager does not confirm device installation or successful synchronization.

<!-- page: inspect | standard -->
# 8 Inspect an existing artifact

![Inspect PDL with file upload, pasted-string input and an optional QR passcode.](assets/inspect-pdl.png)

1. Open **Inspect PDL**.
2. Upload a `.pdl` file or QR image, **or** paste the complete PDL string. If both are supplied, the pasted string takes precedence; clear it before inspecting a file.
3. For a protected QR, enter its passcode.
4. Select **Inspect**. Review the structure and checksum results, organization, identity, expiry, products and any reported errors.

**Expected result** A decoded summary or a specific failure is shown. Inspection does not save the artifact into the library and does not require its source ODL to be loaded here.

:::panel
**A passing check has limits.** Structure and checksum checks help detect malformed or damaged artifacts. They do not establish that an OLT was issued by Ditto, prove entitlement, authenticate the issuer, or confirm acceptance by a target application. The fictional examples in this guide can pass format checks.
:::

If a QR does not decode, use the original PNG with its complete border or inspect the original `.pdl`. For a passcode error, confirm the passcode and artifact together; a wrong passcode and a damaged encrypted payload can produce the same error.

<!-- page: refresh | standard -->
# 9 Refresh or clone a PDL

![Refresh Token form for a fictional PDL, preserving its device identity while preparing a replacement artifact.](assets/refresh-pdl.png)

### Refresh an existing identity

1. Open the saved PDL and select **Refresh Token**.
2. Check the source details, choose a new expiry within the source ODL's expiry, and update the label if needed.
3. Choose QR passcode protection again if required. The previous passcode is not stored or automatically reused.
4. Submit the refresh and review the new PDL. Distribute it and verify it in the target application using that product's update procedure.

**Expected result** The manager creates a new PDL record while preserving the App ID, Shared Key and applicable authentication/mesh settings. It retains the original record marked **superseded**.

Refresh uses the OLT already stored in the source ODL. It does not obtain a newly issued OLT, extend the ODL itself, push an update to a device or remotely revoke the original artifact. Contact the issuer when the organization license needs renewal.

### Clone as a starting point

Use **Clone** from the full PDL detail page to prefill Create PDL with an existing record's values. Review the source ODL, identity, expiry, label and QR options before creating the new record. A clone prefills identity values; change them only when you intend a different mesh identity. A clone is a new artifact and does not mark the source as superseded.

<!-- page: activity | standard -->
# 10 Track and manage stored licenses

![Activity view showing the two fictional PDL creation records and their deployment status.](assets/activity.png)

### Record handoff

Open **Activity** to see created and refreshed PDL records. Use the deployed control to record an operator's handoff status and export CSV when you need a separate working record.

**Deployed** is a manual flag. It does not mean the manager contacted a device, checked installation or verified a live license. Activity is derived from the PDLs currently stored in this database. It is not an immutable audit log and does not retain every deployment-toggle event.

### Find and remove records

Use the library's search, filters and available list/gallery/board views to find a PDL. Check the identity, expiry and source ODL before reusing or exporting it.

:::panel
**Removing an ODL deletes its associated PDL records.** Export anything you need and make a protected backup before using **Remove** in ODLs. Deletion also removes their derived Activity entries. It does not revoke artifacts already handed out or remove licenses installed on devices.
:::

### Settings in this build

Settings provides storage information, appearance controls and application information. **Change password**, **Clear all data** and **Export diagnostics** are disabled. Use the application operator's supported maintenance process for those needs; do not reset the database as a routine password change.

<!-- page: startup | standard -->
# Appendix A Start the delivered application

These steps assume a supplied **2.0.0 offline delivery bundle**, Docker already installed and a browser. Use the bundle's README for the exact filenames and platform-specific commands. Source checkouts use different folders; do not mix their instructions with the bundle layout.

1. **Select the matching image.** Use `linux-amd64` for Intel/AMD hosts or `linux-arm64` for ARM hosts such as Apple Silicon. Verify the archive checksum using the delivered instructions and compare with the trusted checksum supplied separately.
2. **Load the image.** From the bundle's `run/` folder, use the supplied loader, or load the matching archive with Docker. For example:

```sh
docker load -i ../images/ditto-license-manager-2.0.0-linux-amd64.tar.gz
```

3. **Configure the first-start password.** Copy `run/.env.example` to `run/.env` and edit its `PDL_DEFAULT_PASSWORD` and `SESSION_SECRET` values before the first start. Choose a strong password and protect this file.
4. **Start from `run/`.** The image is already loaded; no build or internet connection is required:

```sh
docker compose up -d
docker compose ps
```

5. Open `http://127.0.0.1:3000`, unlock with the configured password, then [load your organization license](#organization-license).

### Stop, inspect and restart

Run these commands from the same `run/` folder:

```sh
docker compose logs -f web
docker compose restart web
docker compose down
```

The last command stops and removes the container while keeping the host data folder. Follow [Backup and recovery](#recovery) before maintenance or updates.

### Enable access from other computers

For remote use, have an administrator publish License Manager through an **HTTPS reverse proxy** with a certificate trusted by the users' devices. Keep the application's port accessible only to the proxy: retain the loopback binding for a proxy on the same host, or use an isolated private connection for a separate proxy. Encrypt that connection too if it crosses a network between hosts.

Require HTTPS for the entire session and add individual sign-in at the proxy, preferably through your organization's identity provider with multifactor authentication. Restrict access to authorized operators through a private network, VPN or access gateway. Do not expose the application's HTTP port directly to users or the internet. The application's shared unlock password remains required and does not provide individual accounts or roles.

<!-- page: recovery | compact -->
# Appendix B Backup and troubleshooting

### Protect a recoverable copy

For the delivery bundle, persistent data normally lives in **`run/data/`**, mounted as `/data` inside the container. A custom data directory changes the host location; verify the actual mount before copying anything.

1. Stop the application from `run/` with `docker compose down` so that data is not changing during the copy.
2. Copy the **entire data folder** to protected separate storage, retaining any database companion files. Record the application version, date and configured storage location. Protect the configuration needed to start the service separately.
3. Start again with `docker compose up -d`. Confirm the expected ODLs and PDLs are present.

To recover, stop the service, preserve the current data folder and have the application operator restore the protected copy to the configured mount with suitable permissions. Verify the recovered records before issuing new artifacts. A CSV export and individual PDL files are not a full database backup.

### Resolve common problems

| Symptom | What to check |
| --- | --- |
| Page does not open | Confirm Docker is running, the correct image is loaded, the container is healthy and you are using the configured port on the host machine. Review `docker compose logs -f web`. |
| Password rejected | Confirm the password used when this database was initialized. Changing `PDL_DEFAULT_PASSWORD` later does not replace the saved password. Contact the application operator; do not delete the database to try a new password. |
| No ODL available | Import a matching `.odl` and `.key` pair, or create an ODL with an issued OLT. Check the active selection. |
| ODL import rejected | Check that the key belongs to this file, both files are complete and the ODL is not already imported. |
| Expiry rejected | Choose a future PDL date on or before the source ODL expiry. An expired ODL needs issuer attention. |
| Device rejects the QR | Check scanner support, passcode, image clarity, expiry and the consuming product's supported identity/format. Test the original exported image. |
| Devices do not join the same mesh | Compare their agreed App ID and Shared Key, or OIDC/group-selection configuration. Check transport and product settings in the target product guide. |
| Database write error | Verify the configured host folder exists, has free space and is writable by the container user. Have the operator correct permissions. |

### Request help without exposing credentials

Provide the application build, task attempted, exact error and a sanitized screenshot. Remove tokens, shared keys, client secrets, QR codes, raw PDL strings and exported preference contents from support messages unless an approved secure transfer is specifically arranged.
