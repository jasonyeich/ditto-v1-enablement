<!-- page: overview | standard -->
# Overview

:::panel
The Ditto TAK Server plugin connects a Ditto mesh to TAK Server. It runs as a server peer, exchanges supported Ditto documents, and bridges them to standard TAK clients through TAK Server. Standard clients continue to use their normal TAK Server connection.

Use this guide to install an issued plugin JAR and Portable Ditto License (PDL), configure a single v1 mesh, connect an ATAK Ditto peer, and verify data exchange in both directions. The main procedure uses an offline shared key identity and a static TCP connection.

### How the connection works

![ATAK with Ditto connects to the TAK Server plugin over Ditto TCP; the plugin bridges to a standard TAK client over its normal server connection.](assets/connection.svg)

The Ditto listener and the standard TAK Server connection are separate paths. A connection in the Ditto peer list confirms peer connectivity; receiving a test item on the other client confirms the bridge works.

### Contents

| Install and configure | Connect verify and maintain |
| --- | --- |
| [Before you begin](#planning-and-prerequisites) · [[page:planning-and-prerequisites]] | [Check startup](#startup-checks) · [[page:startup-checks]] |
| [Install the plugin and PDL](#plugin-installation) · [[page:plugin-installation]] | [Connect the ATAK peer](#atak-peer-connection) · [[page:atak-peer-connection]] |
| [Configure the v1 mesh](#mesh-configuration) · [[page:mesh-configuration]]–[[page:mesh-sync-configuration]] | [Verify data exchange](#data-exchange-checks) · [[page:data-exchange-checks]] |
| [Groups and sync direction](#group-routing-and-synchronization) · [[page:group-routing-and-synchronization]] | [Update and recover](#updates-and-recovery) · [[page:updates-and-recovery]] |
| [Allow connections](#network-access) · [[page:network-access]] | [Troubleshooting and logs](#troubleshooting) · [[page:troubleshooting]] |
| [Set logging and start the service](#service-environment-and-startup) · [[page:service-environment-and-startup]] | |
:::

<!-- page: planning-and-prerequisites | standard -->
# Planning and prerequisites

:::panel
## 1 Before you begin

Start with a working TAK Server. Verify that a standard client can connect and exchange data before installing the Ditto plugin.

### Prepare the server and installation files

1. **Confirm the plugin service** Use a TAK Server installation with its plugin service enabled. Reconfigure any resource limited installation that omits plugins.

2. **Match the plugin build to TAK Server** Obtain the supplied -all.jar built for your installed TAK Server version. For example, a TAK Server 5.6 build has takserver-5.6 in its filename. The plugin release number is separate from the v1 document schema used in this guide.

3. **Obtain the issued identity** Obtain the issued PDL for the intended mesh. The ATAK peer needs a compatible identity for the same mesh. License generation is a separate workflow.

4. **Plan the bridge** Choose the server address, TCP port, peer name, persistent data directory and TAK groups. Arrange administrator access and a restart window.

5. **Prepare two test clients** Use one ATAK device with the v1 Ditto plugin and one standard TAK Server client. Have a small approved test file and a test group available.

### Key locations

Examples use a Linux installation rooted at /opt/tak and the tak service account. Adapt paths and service management for your installation.

| Item | Location |
| --- | --- |
| Plugin JAR | /opt/tak/lib/ditto-edge-sync-tak-server-*-all.jar |
| Plugin YAML | /opt/tak/conf/plugins/tak.server.plugins.DittoEdgeSyncTakServerPlugin.yaml |
| Issued PDL | /opt/tak/conf/plugins/ditto.pdl |
| Ditto data in this guide | /opt/tak/data/ditto1 |
| TAK Server configuration | /opt/tak/CoreConfig.xml |
| Plugin log | /opt/tak/logs/takserver-plugins.log |

**Note** Keep a protected copy of the existing JAR, YAML and PDL before an update. Plan persistent storage for Ditto data and attachment downloads, especially in containers.
:::

<!-- page: plugin-installation | standard -->
# Plugin installation

:::panel
## 2 Install the plugin and issued identity

Run these commands on the server host. Substitute the supplied JAR filename and issued PDL path.

1. **Stop the service** These examples use the README’s takserver unit. Confirm which unit launches plugins on your system. A full server restart interrupts connected clients.

```bash
sudo systemctl stop takserver
sudo install -d -o tak -g tak -m 0750 /opt/tak/conf/plugins
sudo install -d -o tak -g tak -m 0750 /opt/tak/data/ditto1
```

2. **Place the matching plugin JAR** During an update, first move the old Ditto JAR outside /opt/tak/lib to protected backup storage. Keep one active plugin version. Set PLUGIN_JAR to the supplied filename; the example below is a build for TAK Server 5.6.

```bash
PLUGIN_JAR=ditto-edge-sync-tak-server-2.0.0-3759db1-takserver-5.6-all.jar
sudo install -o tak -g tak -m 0640 "./$PLUGIN_JAR" /opt/tak/lib/
```

3. **Place the issued PDL** Keep its contents unchanged and restrict access to the service account and authorized administrators.

```bash
sudo install -o tak -g tak -m 0600 \
  /path/to/issued/ditto.pdl /opt/tak/conf/plugins/ditto.pdl
```

4. **Create the YAML** Combine pages [[page:mesh-configuration]] and [[page:mesh-sync-configuration]] in one file using the exact filename below. Use spaces for indentation. Both pages configure the same dittoApps entry.

```bash
PLUGIN_CONF=/opt/tak/conf/plugins/\
tak.server.plugins.DittoEdgeSyncTakServerPlugin.yaml
sudoedit "$PLUGIN_CONF"
```

5. **Protect and check access** In the same shell, set ownership and permissions. Verify the JAR is readable by tak as well as the files checked below.

```bash
sudo chown tak:tak "$PLUGIN_CONF"
sudo chmod 0640 "$PLUGIN_CONF"
sudo -u tak test -r "$PLUGIN_CONF"
sudo -u tak test -r /opt/tak/conf/plugins/ditto.pdl
sudo -u tak test -w /opt/tak/data/ditto1
```

**Expected result** The JAR, PDL and YAML are in place. Complete configuration and environment settings before starting the service.
:::

<!-- page: mesh-configuration | standard -->
# Mesh configuration

:::panel
## 3 Configure the v1 mesh

The following example starts one offline shared key mesh and enables a static TCP listener. Use it with the synchronization settings on page [[page:mesh-sync-configuration]] in the same YAML file.

### Identity and transport

<!-- example: single-mesh.yaml -->
```yaml
dittoApps:
  - dir: /opt/tak/data/ditto1
    deviceName: TAK-Server-1
    dittoLogLevel: INFO
    autoFetchAttachments: true
    dittoOfflineSharedKeyIdentity:
      pdlFilePath: /opt/tak/conf/plugins/ditto.pdl
    dittoTransport:
      enableAll: false
      enableBle: false
      enablePtPWifi: false
      enableLan: false
      enableMdns: false
      enableMulticastDiscovery: false
      enableTcpListener: true
      listenTcpAddress: 0.0.0.0
      listenTcpPort: 4000
```

### Choose the identity for the deployment

Declare exactly one identity block in each dittoApps entry. The example uses dittoOfflineSharedKeyIdentity for an offline mesh. It does not require a Ditto cloud connection. Do not copy the repository’s multiple identity examples into a single entry.

Use dittoOnlinePlaygroundIdentity or dittoOnlineAuthIdentity only with the matching issued PDL and approved deployment. Online Auth requires PDL client credentials and reachability to the identity provider and Ditto endpoints.

**Note** Current source also supports Shared Key with OIDC and multiple derived meshes. That deployment needs separate group and port planning; it is outside this single mesh procedure.

### Choose stable local storage

Keep dir unique for each configured Ditto instance. Preserve this directory across restarts and container replacement. A path change can start a different local store; it is not a cleanup or license renewal procedure.

autoFetchAttachments is enabled so a hub can download file content and relay it to other peers. A document reference alone does not make the file available for forwarding. Allow for attachment storage growth.
:::

<!-- page: mesh-sync-configuration | standard -->
# Mesh configuration

:::panel
## 3 Configure the v1 mesh continued

Append these settings beneath dittoTransport, at the same indentation level as dittoTransport. Replace DITTO_TEST in every section with the exact approved TAK Server group name.

<!-- example: single-mesh.yaml -->
```yaml
    trackSync:
      syncServerTracksToDitto: true
      syncDittoTracksToServer: true
      syncDaysAgo: 1
      groups: [DITTO_TEST]
      allowUngroupedMessages: false
    mapItemSync:
      syncServerMapItemsToDitto: true
      syncDittoMapItemsToServer: true
      syncDaysAgo: 3
      groups: [DITTO_TEST]
      allowUngroupedMessages: false
    chatSync:
      syncServerChatToDitto: true
      syncDittoChatToServer: true
      syncDaysAgo: 3
      groups: [DITTO_TEST]
      allowUngroupedMessages: false
    alertSync:
      syncServerAlertToDitto: true
      syncDittoAlertToServer: true
      syncDaysAgo: 1
      groups: [DITTO_TEST]
      allowUngroupedMessages: false
    fileSync:
      syncServerFileToDitto: true
      syncDittoFileToServer: true
      wrapUploadsInDataPackage: true
      syncDaysAgo: 10
      groups: [DITTO_TEST]
      allowUngroupedMessages: false
    cotEventSync:
      enableCotEventSync: false
    missionSync:
      enableMissionSync: false
endpointRoleAdminGated: false
```

### Keep the configuration on v1

The v1 bridge uses the five per-type sections above. There is no separate v1 selector. CoT Event Sync and Mission Sync are v2 features; keep both disabled. The repository example’s top level takServer REST credentials are not needed for this v1 path.

Data Package wrapping is enabled for this interoperability example; its source default is false. Check the approved file types. Keep web administration read only.
:::

<!-- page: group-routing-and-synchronization | standard -->
# Group routing and synchronization

:::panel
## 4 Choose groups and sync direction

Set direction, TAK groups and startup history for each data type. Review the bridge before connecting an operational mesh.

### Set the direction for each data type

| Direction | Server to Ditto | Ditto to Server |
| --- | --- | --- |
| Both directions | true | true |
| Server to Ditto only | true | false |
| Ditto to Server only | false | true |
| Mesh subscription only | false | false |

For tracks, use syncServerTracksToDitto and syncDittoTracksToServer. Set the flags explicitly; source defaults are false.

### Map TAK Server groups deliberately

1. **Match TAK group names** Create or select DITTO_TEST through normal TAK administration. Give the standard test client the required send and receive permissions.

2. **Apply each mapping** For tracks, map items, chat and alerts, groups labels Ditto data sent into TAK Server. A nonempty list also filters server data, including files, entering Ditto to matching TAK groups.

3. **Check ungrouped messages** With named groups and allowUngroupedMessages: false, ungrouped server messages and file uploads are skipped. Diagnose missing group metadata before relaxing this setting.

**Note** Empty groups remove the server to Ditto filter; the README describes a `__ANON__` fallback for CoT sent to TAK Server. Use named groups and test visibility. TAK group mappings do not isolate users within the Ditto mesh.

**File access limitation** In the source revision reviewed for this guide, files uploaded from Ditto to TAK Server receive all-groups access rather than the configured group restriction. Enable this direction only where that visibility is acceptable.

### Choose the startup history window

syncDaysAgo sets the cutoff at midnight UTC that many days before startup: 1 day for tracks and alerts, 3 for map items and chat, 10 for files in this example. It does not set retention.

Test with new content and correct clocks. Expired or removed items may remain unavailable.
:::

<!-- page: network-access | standard -->
# Network access

:::panel
## 5 Allow connections

For the static TCP example, ATAK initiates a connection to the plugin listener. Allow that path through the host firewall and any intervening network controls.

### Confirm the required network paths

| Path | Purpose | Configuration |
| --- | --- | --- |
| ATAK Ditto peer → server TCP 4000 in this example | Ditto document and attachment sync | Match listenTcpPort. Use the externally reachable host and mapped port. |
| Standard TAK client → TAK Server | Normal TAK client connection | Keep the server’s established client connector, certificates and access rules. |
| Administrator → TAK Server HTTPS | Plugin listing and status page | Use the configured web connector; README examples use port 8443. |
| LAN discovery when selected | Optional automatic discovery | Requires compatible LAN settings and multicast reachability; mDNS uses UDP 5353. Disabled in the baseline. |

If the host uses firewalld, the following opens the example listener. Apply the rule to the approved zone and restrict sources using your site’s network policy.

```bash
sudo firewall-cmd --permanent --add-port=4000/tcp
sudo firewall-cmd --reload
```

For Docker, publish or route the Ditto listener through the container network as well as the host firewall. Match the host port used by ATAK to the container listener. Host firewall changes alone do not publish a container port.
:::

<!-- page: service-environment-and-startup | standard -->
# Service environment and startup

:::panel
## 6 Set logging and start the service

Set the environment of the plugin JVM, then start the service and check its status.

### Set the Ditto logging environment

Set the following variable in the environment of the process that launches the plugin JVM. It prevents always-on Ditto debug files from accumulating regardless of dittoLogLevel.

```bash
DITTO_DISABLE_ALWAYS_DEBUG_ON_DISK_LOGS=1
```

For the README’s systemd layout, run sudo systemctl edit takserver and add the following override. If a separate unit launches plugins, apply it to that unit instead.

```ini
[Service]
Environment="DITTO_DISABLE_ALWAYS_DEBUG_ON_DISK_LOGS=1"
```

For containers, add the same environment variable to the deployment definition and recreate the container using your normal process. Persist the JAR, configuration, PDL and Ditto data as required by that deployment.

### Start the service

```bash
sudo systemctl daemon-reload
sudo systemctl restart takserver
sudo systemctl status takserver --no-pager
```

**Expected result** The service starts. Continue with the plugin log and listener checks; a running TAK Server service alone does not confirm Ditto is ready.
:::

<!-- page: startup-checks | standard -->
# Startup checks

:::panel
## 7 Check startup

### Read the log and check the listener

1. **Read the startup log** Inspect the interval after restart. Confirm the intended Ditto app starts without identity, configuration or storage errors.

```bash
sudo tail -n 150 /opt/tak/logs/takserver-plugins.log
```

The README shows these indicators; wording varies by release. Where a startup summary is available, expect every configured app fully started, with no partial starts or failures.

```text
Creating Ditto TcpListener on port 4000
Starting Ditto sync...
Ditto sync started successfully.
```

2. **Check the listener** Confirm the address and port. In a container, check inside its network namespace and verify the external port mapping separately.

```bash
sudo ss -ltnp 'sport = :4000'
```

### Check the plugin pages

3. **Check the plugin listing** Sign in with an authorized browser identity. Confirm DittoEdgeSyncTakServerPlugin is present and inspect its status.

```text
https://<server>:8443/Marti/plugins/index.html
```

4. **Review the read only page** Check configured apps, live status, masked PDL information and parsed YAML. Adjust the HTTPS port for your server.

```text
https://<server>:8443/Marti/api/plugins/
tak.server.plugins.DittoEdgeSyncTakServerPlugin/submit
```

Enter the wrapped address as one continuous URL. Verify identity, data directory, listener and v1 settings.

### Administrative controls

Keep endpointRoleAdminGated: false. The page remains read only and secrets stay masked.

Writable administration requires ROLE_ADMIN rules on both submit endpoints and verified rejection of non-admins before endpointRoleAdminGated is set to true. The flag asserts that access control exists; it does not create it. Follow the README’s complete optional procedure.

**Expected result** Plugin listed, Ditto started and listener reachable. Verify delivery with the two-client checks on page [[page:data-exchange-checks]].
:::

<!-- page: atak-peer-connection | standard -->
# ATAK peer connection

:::panel
## 8 Connect the ATAK Ditto peer

Use an ATAK device with the v1 Ditto plugin installed and an issued identity for the same mesh as the server. Complete its normal license and permission prompts first.

### Configure the static connection

1. **Open transport settings** Open Ditto → Settings → Transports. The ATAK settings route can also appear under Tool Preferences → Specific Tool Preferences → Ditto Edge Sync Preferences.

2. **Enable TCP Client** Set TCP Client on. In TCP IP Address, enter the server hostname or IP address reachable from the Android device. Enter the matching listener port in TCP IP Port, for example 4000.

3. **Select mesh formation behavior** Use candidate for an available peer that mesh formation may select. Use force when the ATAK deployment requires this server connection. Verify the intended behavior with the selected ATAK build.

4. **Check the connection** Return to the Ditto dashboard and open Presence Viewer. Confirm a connection to the intended server peer. Use deviceName, such as TAK-Server-1, to distinguish the server from nearby peers.

### Use a controlled verification topology

For this test, connect the ATAK Ditto peer through Ditto only. Disable its ordinary TAK Server streaming connection if it provides an alternate path. Keep the standard client connected normally to TAK Server.

Prevent alternate server or mesh routes during the initial check, or record any links that must remain active.

### Prepare content sharing on ATAK

Enable the ATAK Ditto sharing settings needed for the test. Auto Sync publishes eligible local updates; Add Content or an item’s Send workflow can share a chosen item manually. For the chat test, use the Ditto group chat on the ATAK Ditto peer and All Chat Rooms on the standard client. The bridge maps these rooms in both directions.

Use normal TAK Server workflows on the standard client and the group selected on page [[page:group-routing-and-synchronization]]. Give both clients distinct callsigns and fresh position updates.

**Note** TCP port 4000 is the Ditto listener in this example. It is not the address or port for ATAK’s normal TAK Server streaming connection. Use the container’s published host port when it differs from the internal listener.

**Expected result** Presence Viewer reports the server peer and the standard client stays connected to TAK Server. Verify content delivery next; peer status alone does not prove it.
:::

<!-- page: data-exchange-checks | standard -->
# Data exchange checks

:::panel
## 9 Verify data exchange

Use newly created, clearly named test items. Record the server, plugin, ATAK and Ditto plugin versions, identity type, group, network path and results.

### Run the exchange check

1. **Test Ditto to TAK Server** On the ATAK Ditto peer, create a marker named DITTO-TO-TAK-01 and share it through Ditto. Confirm the standard client receives it through TAK Server in the intended group. Compare the name and position.

2. **Test TAK Server to Ditto** On the standard client, create a marker named TAK-TO-DITTO-01 and broadcast it through TAK Server. Use broadcast rather than a direct send to a contact. Confirm it appears on the ATAK Ditto peer. Move or rename it, broadcast it again, and verify the update.

3. **Check the selected data types** Use the table below to verify the additional enabled bridge functions. Observe both the sending and receiving client; a log line alone does not establish success.

| Data type | Check | Expected result |
| --- | --- | --- |
| Tracks | Publish fresh position updates from each client. | The opposite client receives the expected callsign and position. |
| Chat | Send from the ATAK Ditto peer's Ditto group chat to the standard client's All Chat Rooms, then reply from All Chat Rooms. | The message appears in All Chat Rooms on the standard client; the reply appears in Ditto group chat on the ATAK Ditto peer. |
| Alerts | Use a coordinated test alert in an isolated test environment. | The opposite client receives the alert. Clear it and verify the intended behavior. |
| Files from TAK | Upload a small Data Package to TAK Server from the standard client. | It appears as an attachment on Ditto and its contents can be downloaded and opened. |
| Files from Ditto | Share a small approved attachment through Ditto. | The server stores the bridged file or package; the standard client can manually download and open it. |

Files bridged from Ditto are not currently automatically pushed to standard TAK Server clients. A thumbnail, filename or document entry does not confirm that the file bytes are available. Open the received file to finish the check.

4. **Verify access and direction** Use a marker to confirm a client outside the mapped group does not receive group restricted test data. Files uploaded from Ditto are excluded from this group-isolation check; see the limitation on page [[page:group-routing-and-synchronization]]. If using a one way bridge, verify that the disabled direction remains blocked. Check ungrouped server messages against the chosen policy.

5. **Check reconnection** Interrupt the ATAK Ditto connection briefly, make a new eligible change, restore the path and verify synchronization. Watch for duplicate items, repeated alerts or continuous message loops.

**Pass condition** The ATAK Ditto peer and standard client exchange the enabled data types in the configured directions, with the group behavior described on page [[page:group-routing-and-synchronization]].
:::

<!-- page: updates-and-recovery | standard -->
# Updates and recovery

:::panel
## 10 Update and recover

Use a maintenance window for plugin replacement and changes that require service restart. Keep the previous working files until the new installation has passed the data exchange checks.

### Update the plugin

1. **Record the working state** Record TAK Server and plugin versions, identity type, PDL path, groups, listener and data directory. Save the working YAML and deployment definition.

2. **Back up before replacement** Stop the plugin JVM before backing up its data directory. Protect the old JAR, YAML, PDL and consistent data backup outside the active library directory.

3. **Install the replacement** Replace the JAR using page [[page:plugin-installation]] and apply release required configuration changes. Preserve the PDL and data path unless the release instructions require a change.

4. **Restart and verify** Restart the service, check startup, reconnect the ATAK peer and repeat the two direction marker test. Test files as well when file handling or the Ditto SDK changed.

### Replace an issued PDL

Obtain a replacement PDL through the approved licensing process. Verify its mesh and identity type. Stop the plugin service, protect the old PDL, install the replacement with the required permissions, restart and verify peer connectivity.

Restart after PDL replacement. Treat an App ID or mesh change as a planned identity migration and verify the intended content with the deployment owner.

### Recover a failed update

1. **Stop and preserve evidence** Save the relevant startup log and error details. Stop the service before changing plugin files.

2. **Restore a compatible set** Restore the previous JAR and configuration. Restore the previous PDL when identity replacement caused the failure. Follow release guidance for store compatibility; an older plugin may not be able to read a store opened by a newer SDK.

3. **Verify recovery** Start the service and repeat the startup and data exchange checks. If data restoration is required, use the consistent backup and the approved recovery procedure.

**Note** Do not delete the Ditto data directory as a routine troubleshooting step. It contains local replicated data and attachment content. A history window change does not remove stored data or establish a retention policy.
:::

<!-- page: troubleshooting | standard -->
# Troubleshooting

:::panel
## 11 Troubleshoot and collect logs

Check the problem at the layer where it occurs: service startup, Ditto initialization, peer connection, then content routing.

### Find the failing layer

| Symptom | Check first |
| --- | --- |
| Plugin absent from the list | Confirm the plugin service is enabled, the fat -all.jar is in /opt/tak/lib, and only one intended version is installed. Read the plugin startup log. |
| Plugin or Ditto fails to start | Check the exact YAML filename, indentation, identity selection, PDL path and service account access. Confirm the data directory is writable. |
| TCP listener missing | Check enableTcpListener, listenTcpAddress and port conflicts. In a container, inspect the listener inside the container and the published host port. |
| Peer cannot connect | Confirm same mesh identity, reachable host and port, client TCP setting, firewall, routing and container mapping. A TCP probe tests reachability, not Ditto authentication. |
| Peer connected but no markers | Check direction flags on both sides, named TAK groups, ungrouped message filtering, fresh test content and startup history window. Verify the v1 path is enabled. |
| Files listed but unavailable | Confirm autoFetchAttachments, free disk space and download completion. Download the bridged file manually on the standard client. Check file group metadata. |
| Disk usage grows quickly | Confirm the logging environment variable reaches the plugin JVM. Check attachment storage and the local data directory before applying any approved retention action. |

### Collect a focused support record

Record when the failure occurred, exact versions, deployment type, relevant group and port settings, the two test clients, expected result and observed result. Capture the startup interval plus the failed exchange from takserver-plugins.log. Use the normal deployment tooling for container logs and service status.

```bash
sudo tail -n 200 /opt/tak/logs/takserver-plugins.log
sudo journalctl -u takserver --since "30 minutes ago" --no-pager
```

Review logs and configuration before sharing them. Remove tokens, shared keys, client secrets, passwords and operational content. Send only the relevant, sanitized material through an approved support channel; do not include a complete PDL in routine troubleshooting correspondence.

Ditto plugin support: tak@ditto.live, as listed in the plugin README. For base TAK Server installation, connectors, certificates or server administration, use TAK Server documentation and your server support process.
:::

