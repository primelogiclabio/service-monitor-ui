// The text behind the Help panels and the Help page. Plain data, so one place holds every explanation.
// Backticks mark `code`; see parts().

/**
 * @typedef {{ title: string, summary: string, steps?: string[], fields?: { name: string, text: string }[], notes?: string[] }} Topic
 * @type {Record<string, Topic>}
 */
export const HELP = {
  dashboard: {
    title: 'The dashboard',
    summary:
      'How everything is doing at a glance. The headline gives the worst status anywhere, the tiles count servers and checks, and every server has a card under its cluster. Select a card to open the server.',
    fields: [
      { name: 'Up', text: 'The latest result is fine.' },
      { name: 'Warning', text: 'Over its warning threshold, a certificate about to expire, or a container that is starting or keeps restarting.' },
      { name: 'Down', text: 'Failed as many times in a row as the check allows (its "Failures before down").' },
      { name: 'Unknown', text: 'No result yet, or the check could not tell, for example when the agent may not read what it should test.' },
      { name: 'Disabled', text: 'Switched off: it keeps its history but does not run and does not count.' },
      { name: 'Offline', text: 'The server\'s agent has not reported for 90 seconds (the hub\'s `agent-stale-seconds`), so its checks are out of date.' },
    ],
    notes: [
      'A server shows the worst of its enabled checks, and Down when its agent is offline; a cluster shows its worst server.',
      'Cluster, Search and Problems only narrow the cards. A card lists the checks that are not up, or says how many pass.',
      '"Checks run by the hub" are checks that belong to no server, such as a website the hub tests from its own network.',
      'The page asks the hub for news every 5 seconds; the bottom of the page says when it last did. Live shows changes as they happen.',
      'Administrators see Add server, which registers a new server (see Adding a server).',
    ],
  },
  server: {
    title: 'A server\'s page',
    summary:
      'One server and its checks: its cluster, operating system, agent version, and when its agent last reported. Select a check\'s name to see its history and its buttons (see Monitors).',
    fields: [
      { name: 'Add check', text: 'A check for this server, with the server already chosen (see Adding a check).' },
      { name: 'Maintenance', text: 'Before a planned restart: no alert about this server, its agent or its checks is sent until everything is back or the time is up, whichever comes first. When it ends, anything not back to how it was alerts once. On the server itself, `svcmon agent maintenance 20m` does the same. End now lets the alerts out at once.' },
      { name: 'Rename or move', text: 'Changes the name the hub shows and the cluster the server is grouped under. The agent and its checks carry on as before.' },
      { name: 'Remove', text: 'Deletes the server with its checks and history, and revokes its agent\'s credential. The agent stays installed on the machine until you uninstall it there with `svcmon agent uninstall`.' },
      { name: 'Time range for charts', text: 'How far back every chart on the page goes, from 1 hour to 7 days.' },
    ],
    notes: [
      'A red banner means the agent has gone quiet: check that the `svcmon-agent` service is running on the server and can reach the hub.',
      'A yellow Maintenance banner means the server\'s alerts are held back for a while; the page still shows what is happening.',
      'Only the checks someone adds are run. On the server, `svcmon agent services` and `svcmon agent containers` list what could be checked.',
      'Read-only users see the same page without the buttons.',
    ],
  },
  monitors: {
    title: 'Monitors',
    summary:
      'Every check on the hub in one table, from every server and the hub itself. Narrow it down, then select a check\'s name to see its history and its buttons.',
    fields: [
      { name: 'Search, Cluster, Type, Show', text: 'Narrow the table. Show "Problems only" for checks that are not up, or "Disabled" for checks that are switched off.' },
      { name: 'Chart range', text: 'How far back the history of an opened check goes, from 1 hour to 7 days. CPU, memory and disk are drawn as percent used against their thresholds, HTTP, TCP and ping as response time, and service and container checks as a strip of results.' },
      { name: 'Reading', text: 'The latest measurement: response time, or percent used for CPU, memory and disk.' },
      { name: 'Agent file', text: 'The check comes from the server\'s own `checks.json`, so it is changed there (or with `svcmon agent check` on that server). Here you can view its settings and switch it off or on; to delete it, take it out of the file first. "Removed from agent file" means it was: it stays off, and Delete clears its history.' },
      { name: 'Run now', text: 'Runs a check that the hub runs straight away and records the result. Checks on an agent run on their own schedule.' },
      { name: 'Disable, Enable', text: 'Stops or restarts a check. Its history is kept, and it does not count while it is off.' },
      { name: 'Edit, Delete', text: 'Change the check\'s settings, or remove it with its history.' },
    ],
    notes: [
      'The hub keeps each result for 30 days (its `retention-days` setting).',
      'Administrators see Add check (see Adding a check) and the buttons; read-only users can look at everything.',
    ],
  },
  addServer: {
    title: 'Adding a server',
    summary:
      'Servers add themselves. Run one command on the server, with the small `svcmon` agent, and it registers with this hub on its own. The command is made for you here, with this hub\'s address and a join key already in it. The agent only connects out, so the server needs no open ports.',
    steps: [
      'Choose what the server needs: a new agent installed, or an agent that is already installed enrolled with this hub. The command is ready to copy, with the hub address and a join key filled in. Add a cluster if you want the server grouped (optional).',
      'A new agent: copy the `svcmon` program to the server (one file: from the release, unpack `svcmon-agent-<version>-<system>-<cpu>.tar.gz` for its system, whose folder holds `svcmon`, or on Windows rename the `.exe` to `svcmon.exe`; or one you built) and run the install command from its folder, in an elevated PowerShell on Windows or with `sudo` on Linux or macOS. It registers the server under its host name and starts the agent as a service.',
      'An agent that is already installed (registered with another hub, or removed from this one): run the enroll command, then restart the agent service; both lines are given for each system. It keeps its program and service and only changes which hub it reports to.',
      'The server shows up on the Dashboard within seconds. Nothing is monitored until you add checks: open the server and choose Add check.',
    ],
    notes: [
      'The join key in the command is made by the dashboard when you open the page. It works for 24 hours and registers any number of servers; "Make a new one" replaces it. Anyone holding it can add servers, so keep it like a password. If it leaks, revoke it under "Other ways"; servers it already registered keep working.',
      '"Other ways" has a join key that lasts longer (for a script or a team, optionally tied to one cluster) and a one-time token for a single server. A one-time token works once and expires after 1 hour unless you choose another time, 1 day at most. Unused tokens can be revoked under Settings, Agents.',
      'Registering gives the server its own permanent credential, kept in `agent.json` on that server; the join key or token is no longer needed afterwards.',
      'The command uses the address of this page for the hub. Choose Change beside it when that is not what the server should use: on the hub\'s own machine give the local address (a link fills it in), and if this page is reached through a load balancer give the hub\'s internal address.',
    ],
  },
  addCheck: {
    title: 'Adding a check',
    summary:
      'A check is one thing that is tested on a schedule: a web address that answers, a port that is open, a host that replies, a service or container that is running, or CPU, memory or disk staying under a limit. Nothing is monitored until someone adds it, here or in the server\'s own checks.json (a check from that file is tagged "Agent file" and is changed there, not here).',
    steps: [
      'Give it a name you will recognise in an alert.',
      'Choose the Type. The field beside it changes to match: fill in what to test (the address, host and port, service or container name, or drive).',
      'CPU, memory, disk, service and container checks belong to a server and run on its agent, so choose the server. HTTP, TCP and ping run from the hub unless you choose "The server\'s agent".',
      'The timing defaults suit most checks. Press Add check; its status appears within one interval.',
    ],
    fields: [
      { name: 'HTTP', text: 'Opens a URL. UP when the answer is in the accepted status codes (200-299 unless you change it) and the body contains the text you set, if any. Warns before the certificate expires. "Accept any TLS certificate" is for internal sites with a self-signed one. It does not sign in: a URL with a user name or password (user:password@) is refused. For a page behind a login, add 401 to the accepted status codes to see that it answers.' },
      { name: 'TCP', text: 'Opens a connection to `host:port`, for example `db01:5432`. UP when it connects.' },
      { name: 'PING', text: 'Sends a ping to a host name or address. UP when it answers.' },
      { name: 'SERVICE', text: 'A Windows service, systemd unit or launchd label, by its service name. List what exists on the server with `svcmon agent services`.' },
      { name: 'CONTAINER', text: 'A Docker or Podman container, by its name. UP when it is running, and healthy if it has a health check; WARN while its health check is starting or it keeps restarting; DOWN when it is unhealthy, stopped or missing. List what exists on the server with `svcmon agent containers`. The agent reads the runtime\'s socket, so it needs root or the runtime\'s group (on Windows it uses Docker Desktop\'s pipe). Linux, macOS and Windows.' },
      { name: 'CPU, MEMORY, DISK', text: 'Percent used. Warning and Down thresholds default to 85 and 95 for CPU and memory, 80 and 90 for disk. Disk needs the drive or mount point, such as `C:\\` or `/var`.' },
      { name: 'Runs from', text: 'Where the test starts. The hub tests from its own network; the server\'s agent tests from that server\'s side, which shows whether the server itself can reach something.' },
      { name: 'Every (seconds)', text: 'How often the check runs, from 5 seconds up.' },
      { name: 'Timeout (ms)', text: 'How long to wait for an answer before the attempt counts as failed.' },
      { name: 'Failures before down', text: 'How many failed attempts in a row it takes to report DOWN. 1 reports at once; 2 or 3 avoids an alert for a single dropped packet.' },
      { name: 'Enabled', text: 'A disabled check keeps its history but does not run and does not count in the status.' },
    ],
    notes: [
      'A server is shown offline when its agent has not reported for 90 seconds (the hub\'s `agent-stale-seconds`).',
      'To test a check that the hub runs straight away, open it and choose Run now.',
    ],
  },
  account: {
    title: 'Your account',
    summary: 'Your password, and the browsers where you are signed in.',
    fields: [
      { name: 'Change your password', text: 'From 12 to 128 characters and not your user name. Changing it signs you out everywhere else.' },
      { name: 'Where you are signed in', text: 'Every browser signed in as you, with its address and when it was last used. End signs one out: use it for a browser you no longer use or do not recognise.' },
    ],
    notes: [
      'A sign-in ends after 60 minutes without use, and after 12 hours at most (the hub\'s `svcmon.sessions` settings). The dashboard refreshing itself does not count as use.',
      'Forgot your password? An administrator can give you a new temporary one under Users. If no administrator can sign in, someone on the hub\'s machine runs `java -jar svcmon-hub.jar users reset <name>`.',
      'Signed in with your organisation\'s identity provider? Then your password and your role are kept there, and this page has no password to change.',
    ],
  },
  users: {
    title: 'Users',
    summary: 'The people who may sign in to this dashboard, and what each may do. Only administrators see this page.',
    steps: [
      'Type a user name, choose a role and press Add user.',
      'The hub makes a temporary password and shows it once. Copy it and pass it on safely.',
      'The person signs in with it from the hub\'s internal network and chooses their own password straight away.',
    ],
    fields: [
      { name: 'Read only', text: 'Can look at the dashboard, servers, checks and Settings, Access, and change only their own password.' },
      { name: 'Administrator', text: 'Can also add and change servers and checks, manage users, make and revoke API tokens, and revoke agent credentials.' },
      { name: 'Status', text: 'Active; Must change password (still on a temporary one); or Disabled.' },
      { name: 'Signs in with', text: 'Password, or Identity provider for someone the hub made at their first sign-in with your organisation\'s provider (see Sign-in). Such a user has no password here, and their role comes from the provider at every sign-in, so neither can be changed on this page; Disable still keeps them out.' },
      { name: 'Reset password', text: 'Gives the user a new temporary password, shown once, and signs them out everywhere.' },
      { name: 'Disable, Enable', text: 'Disable signs the user out and stops them signing in, but keeps the account; Enable lets them back in. The tokens they made stop working until then.' },
      { name: 'Delete', text: 'Removes the account. What they did stays under Activity. The tokens they made are revoked with it; servers they added keep reporting.' },
    ],
    notes: [
      'Tokens a person made act for them: they stop while the person is disabled, can only read while the person is read-only, and are revoked when the account is deleted. Before deleting someone, make replacements for the ones a script still needs: the Delete dialog lists them.',
      'Changing someone\'s role signs them out, so the new role applies at once.',
      'Your own account is changed under Account, not here, and the hub always keeps at least one administrator.',
      'Agents, the `svcmon` command line and scripts do not use these accounts; they use tokens.',
    ],
  },
  agents: {
    title: 'Agent credentials',
    summary:
      'Every server\'s agent signs in to the hub with its own credential, made when it registered and kept in `agent.json` on that server. This page lists them, with when each server last reported. Only administrators see it.',
    fields: [
      { name: 'Revoke', text: 'Stops that agent reporting. The server stays, with its checks and history, but shows offline. To bring it back, remove the server on its page and enroll its agent again.' },
      { name: 'One-time tokens not used yet', text: 'Made under "Other ways" on the Add server page. Each can register one server until it expires; revoke one that is no longer needed.' },
    ],
    notes: [
      'Revoke a credential when the server, or its `agent.json`, may be in the wrong hands.',
      'Join keys, which register any number of servers, are kept on the Add server page.',
    ],
  },
  apiTokens: {
    title: 'API tokens',
    summary:
      'Tokens are for programs, not people: the `svcmon` command line and your own scripts use one to call the hub. People sign in with their own account instead. Only administrators see this page.',
    steps: [
      'Give the token a name that says what will use it, choose its access and click Make token. The hub shows the new token once: copy it before you click Done.',
      'From a terminal that already has an admin token, `svcmon token create --name "ops laptop" --scope read` (or `--scope admin`) does the same and prints the new token once.',
      'Where the token will be used, run `svcmon login --hub <hub address> --token <token>`, which saves it for the `svcmon` commands; a script sends it as `Authorization: Bearer <token>`.',
    ],
    fields: [
      { name: 'Name', text: 'Who and what will use the token, up to 100 characters, for example "Sam, ops laptop". The list shows it, so you know which one to revoke.' },
      { name: 'Access', text: 'Read only can look; Admin can also make changes.' },
      { name: 'Revoke', text: 'Anything using the token stops working at once. Only a hash is stored, so a lost token cannot be shown again: revoke it and make a new one.' },
      { name: 'The hub\'s own', text: '`bootstrap` and `initial-admin` are admin tokens the hub made when it was set up, `recovery-admin` one it made when started with `--svcmon.new-admin-token=true`. Revoke one that nothing uses any more.' },
      { name: 'Suspended, Read only for now', text: 'The person the token acts for is disabled, or read-only: it works again, or fully again, when they are enabled or made an administrator.' },
    ],
    notes: [
      'A token acts for the person who made it, and so does one made with it: it stops while they are disabled, can only read while they are read-only, and is revoked when their account is deleted. Otherwise it does not expire, so revoke it when it is no longer used. A token made from the command line with the hub\'s own token acts for nobody, and outlives the people who look after it. Activity lists who made a token and when (match the time with Created).',
      'A token works only from the hub\'s internal network (see Access).',
      'No administrator can sign in and no admin token is at hand? Start the hub once with `--svcmon.new-admin-token=true`: it prints a new one, once, in its console or service log.',
      '`svcmon` is one program with two jobs: the agent on a monitored server, and the command line anywhere (see The svcmon program).',
    ],
  },
  alerts: {
    title: 'Alerts',
    summary:
      'Where the hub sends a message when something changes status: Slack, Discord, email, or a webhook of your own. The hub sends them itself, so alerts keep coming with no browser open. Only administrators see this page.',
    steps: [
      'Click Add channel, choose the type, give it a name and say where to send. For Slack or Discord, make an incoming webhook in that channel\'s settings there and paste its URL.',
      'Choose the statuses it sends on. Down, Warning and Up (the default) tell you about a problem and when it ends.',
      'Click Send test. State shows Working once the message arrived, or Failing with the answer the hub got.',
      'From a terminal, `svcmon alert add slack --name ops --url <webhook URL>` then `svcmon alert test ops` does the same.',
    ],
    fields: [
      { name: 'What sends a message', text: 'A check changing status, once its Failures before down count is reached, and a server\'s agent going silent for longer than the hub allows, or reporting again.' },
      { name: 'Slack, Discord', text: 'An incoming webhook URL from that service, which must be https.' },
      { name: 'Webhook', text: 'The hub posts JSON (`event`, `kind`, `hub`, `time`, `subject`, `from`, `to` and `message`) to your URL, with any headers you add. With a signing secret it also sends `X-Svcmon-Signature: sha256=<HMAC-SHA256 of the body>`, so the receiver can tell the message is this hub\'s.' },
      { name: 'Email', text: 'Sent through your SMTP server, as HTML with a plain-text part or as plain text only. STARTTLS by default, and the hub never falls back to clear text.' },
      { name: 'State, Last delivered', text: 'Whether the latest message, a test included, arrived. Failing shows the error the hub got; Not sent yet means nothing has been sent since the channel was added.' },
    ],
    notes: [
      'Webhook URLs, header values, the signing secret and the SMTP password are secrets: the hub shows them masked and never sends them back. When you edit a channel, leave one empty to keep it; a saved signing secret or SMTP password has a Remove button.',
      'A failing delivery is retried a few times when the problem looks temporary. The hub keeps no list of the messages it sent; the receiver has them.',
      'Disable a channel to pause it, for example during planned work, and keep its settings.',
    ],
  },
  activity: {
    title: 'Activity',
    summary: 'The hub\'s record of who signed in and who changed what, newest first. Only administrators see it.',
    fields: [
      { name: 'Show', text: 'Everything; Sign-ins (signing in and out, refusals, password changes); or Changes (every add, change and delete).' },
      { name: 'Who, From', text: 'The user or token, and the address the request came from.' },
      { name: 'What, Outcome', text: 'What was done, and whether it worked or was refused. Hover over What to see the call the hub received.' },
    ],
    notes: [
      'Sign-ins are kept for 30 days and changes for a year, unless the hub\'s `svcmon.audit` settings say otherwise.',
      'It never holds a password, a token or what was sent. A user name nobody has is shown as unknown, because it may be a password typed in the wrong box.',
      'Agents reporting are not listed; only their registration is.',
    ],
  },
  signIn: {
    title: 'Sign-in',
    summary:
      'How this hub signs people in with your organisation\'s identity provider (Keycloak, Entra ID, Okta, Auth0 and others), besides passwords. It is set in the hub\'s `application.yml` under `svcmon.oidc`; this page only shows it. Only administrators see it.',
    fields: [
      { name: 'Client id, Redirect URI, Post-logout redirect URI', text: 'What the provider needs to know about the hub. Copy them into the provider\'s client settings.' },
      { name: 'How the hub signs in', text: 'The hub proves who it is to the provider with a key pair, so there is no client secret to keep: one it made itself, or one made with signing-keys-tool and given to it in files. Give the provider the public key address (JWKS URL), or paste the public key or upload the certificate shown below.' },
      { name: 'Certificate expires', text: 'For a key pair from files: when its certificate stops being valid. The hub warns here and in its log from 30 days before; make a new pair in time and give the provider its certificate.' },
      { name: 'Roles', text: 'The provider role that makes someone an administrator here, and the one for read-only (if any). Someone with neither cannot sign in. The role is read again at every sign-in.' },
      { name: 'The banner', text: 'Whether the hub has reached the provider. Until it has, the provider\'s sign-in says it is unavailable and passwords still work from inside.' },
    ],
    notes: [
      'From outside the internal network, people sign in with the provider only; passwords, temporary passwords and API tokens work from inside.',
      'The first sign-in makes the person\'s user on this hub, linked to their account at the provider. Someone whose name another user already has is refused rather than given that account.',
      'A new key pair: `java -jar svcmon-hub.jar oidc rotate-key` on the hub\'s machine for the hub\'s own; for one from files, make a new pair with signing-keys-tool and point the settings at it. A provider that fetches the public key address picks it up by itself; one that was given the key or certificate by hand needs the new one.',
    ],
  },
  access: {
    title: 'Access',
    summary:
      'Where this hub may be used from. Inside its internal network it always may. From outside, only people signed in over HTTPS, and only when the hub allows it.',
    fields: [
      { name: 'Internal network', text: 'The addresses that count as inside.' },
      { name: 'Public proxies', text: 'A proxy that people outside come through. A request from it counts as outside, so a proxy that forgets to pass on the visitor\'s address is refused rather than let in.' },
      { name: 'The banner', text: 'Whether this browser counts as inside or outside right now.' },
    ],
    notes: [
      'It is set in the hub\'s `application.yml` under `svcmon.access`, not here, and applies when the hub restarts.',
      'From outside, API tokens and first or temporary passwords never work, and on a hub with an identity provider only the provider\'s sign-in does.',
      'Agents are never refused for where they are.',
      'To check it, open this page from a phone on mobile data: it should say outside.',
    ],
  },
  svcmon: {
    title: 'The svcmon program',
    summary:
      '`svcmon` is one small program with two jobs. On a monitored server it runs as the agent; on any computer its other commands use the hub from a terminal, like this dashboard does.',
    fields: [
      { name: 'Agent commands', text: '`svcmon agent ...`, run on the server itself: `install`, `enroll`, `uninstall`, `services`, `containers`, and `check add|rm|list` for the server\'s own `checks.json`. The agent uses its own credential from `agent.json`.' },
      { name: 'Hub commands', text: '`svcmon status`, `svcmon check ...`, `svcmon alert ...`, `svcmon token ...` and more, from any computer that can reach the hub. They need an API token, saved once with `svcmon login`.' },
      { name: 'Alerts', text: 'Where the hub sends status changes (email, Slack, Discord or a webhook) is set up with `svcmon alert add`; `svcmon alert test` sends a test message. Settings, Alerts does the same in the dashboard.' },
    ],
    notes: ['`svcmon help` lists every command.'],
  },
  live: {
    title: 'Live view',
    summary:
      'The page normally asks the hub for the status every 5 seconds. Switch Live on (top right) and the hub pushes changes as they happen instead. It switches itself off after 5 minutes without activity, and falls back to normal refreshing if the connection cannot be kept.',
  },
  icons: {
    title: 'Info icons',
    summary:
      'The small i beside a field explains it. Hover over it, focus it with the keyboard, or click or tap it to keep the note open; press Escape or click elsewhere to close it.',
  },
};

/** The sections of the Help page, in page order: the jump menu lists them and each `id` is the section's element id. */
export const HELP_SECTIONS = [
  'dashboard',
  'server',
  'monitors',
  'addServer',
  'addCheck',
  'account',
  'users',
  'agents',
  'apiTokens',
  'alerts',
  'activity',
  'signIn',
  'access',
  'svcmon',
  'live',
  'icons',
].map((key) => ({ key, id: sectionId(HELP[key].title), label: HELP[key].title }));

/** "A server's page" -> "a-servers-page". */
function sectionId(title) {
  return title.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/**
 * One short explanation per form field, shown by the info icon (see Tip.svelte) next to the field's label.
 * The key is used as <Tip field="..." />; a test keeps every key used and every use defined.
 * @type {Record<string, { label: string, text: string }>}
 */
export const FIELD_HELP = {
  'check.type': {
    label: 'Type',
    text: "What to test. HTTP, TCP and PING can run from the hub; SERVICE, CONTAINER, CPU, MEMORY and DISK always run on a server's agent.",
  },
  'check.name': { label: 'Name', text: 'How the check is listed on the dashboard and named in alerts.' },
  'check.server': {
    label: 'Server',
    text: 'The server this check belongs to. Required for SERVICE, CONTAINER, CPU, MEMORY and DISK checks and whenever the check runs from an agent. Leave it empty for a check the hub runs on its own, such as a website.',
  },
  'check.runFrom': {
    label: 'Runs from',
    text: "Where the test starts. The hub tests from its own network; the server's agent tests from that server's side, which shows whether the server itself can reach something.",
  },
  'check.expectStatus': {
    label: 'Accepted status codes',
    text: 'The HTTP status codes that count as UP, for example `200-299` or `200,301-302`. Empty means 200-299. Checks do not sign in, so for a page behind a login add `401`: UP then means the site answers.',
  },
  'check.keyword': {
    label: 'Body must contain',
    text: 'If set, the page must contain this text or the check is DOWN. Catches a page that answers 200 while showing an error.',
  },
  'check.certWarnDays': {
    label: 'Certificate warning',
    text: "Turns the check to WARN when the site's certificate expires within this many days. Empty means 14.",
  },
  'check.followRedirects': {
    label: 'Follow redirects',
    text: 'On: a redirect is followed and the final page is judged. Off: the redirect response itself is judged, so a 301 is only UP if you accept it above.',
  },
  'check.ignoreTls': {
    label: 'Accept any TLS certificate',
    text: 'Skips certificate and host name validation. Only for internal sites with a self-signed certificate; it also hides a genuine certificate problem.',
  },
  'check.socket': {
    label: 'Runtime socket',
    text: "Where Docker or Podman listens on the server, for example `/var/run/docker.sock`. Empty means the agent looks in the usual places (Docker's, and Podman's system and per-user sockets). Set it only when the runtime is somewhere unusual.",
  },
  'check.warn': {
    label: 'Warning at',
    text: 'Percent used at which the check turns WARN. Empty uses the default: 85 for CPU and memory, 80 for disk.',
  },
  'check.crit': {
    label: 'Down at',
    text: 'Percent used at which the check is DOWN. Empty uses the default: 95 for CPU and memory, 90 for disk.',
  },
  'check.interval': {
    label: 'Every',
    text: 'How often the check runs, in seconds (5 or more). Shorter means faster detection, more load and more history.',
  },
  'check.timeout': { label: 'Timeout', text: 'How long to wait for an answer, in milliseconds, before the attempt counts as failed.' },
  'check.failures': {
    label: 'Failures before down',
    text: 'How many failed attempts in a row it takes to report DOWN. 1 reports at once; 2 or 3 avoids an alert for a single dropped packet.',
  },
  'check.enabled': {
    label: 'Enabled',
    text: 'A disabled check keeps its history but does not run and does not count in the status.',
  },
  'enroll.label': {
    label: 'Label',
    text: 'A note on the token, shown under Settings, Agents until it is used. It does not name the server: the server uses its own host name unless you add `--name` to the command.',
  },
  'enroll.ttl': {
    label: 'Valid for',
    text: 'The token works once and then expires, so one that is lost or forgotten cannot be used later. Choose longer only if someone will run the command later.',
  },
  'enroll.hub': {
    label: 'Hub address',
    text: "How the server reaches the hub, from the server's side of the network. Use the hub's internal address if this page is reached through a load balancer. The server only connects out, so it needs no open ports.",
  },
  'enroll.cluster': {
    label: 'Cluster',
    text: 'A group name such as prod or staging; the Dashboard groups servers by it. Optional, and it can be changed later with Rename or move.',
  },
  'joinKey.paste': {
    label: 'Join key',
    text: 'A join key you saved when it was created. It only fills in the command on this page; it is not stored or sent anywhere.',
  },
  'joinKey.name': {
    label: 'Join key name',
    text: 'What the key is for, for example the group of servers it will add. Shown in the list so you know which one to revoke.',
  },
  'joinKey.cluster': {
    label: 'Join key cluster',
    text: 'If set, every server registered with this key goes in this cluster, and a server that asks for another one is refused. Leave empty to let each server choose.',
  },
  'joinKey.expiry': {
    label: 'Stops working',
    text: 'A join key works until you revoke it unless you pick a date here. Servers it registered keep working either way.',
  },
  'login.password': {
    label: 'Password',
    text: "Your password on this hub. A first or temporary password works only from the hub's internal network and has to be changed when you sign in with it. The password is sent to the hub and never stored in this browser.",
  },
  'password.new': {
    label: 'New password',
    text: 'From 12 to 128 characters and not your user name; any characters will do. A few unrelated words together are long and easy to remember. Your other sign-ins end when it changes.',
  },
  'user.name': {
    label: 'User name',
    text: 'What the person types to sign in: 1 to 64 letters, digits and . _ @ - (an email address works). Two users cannot share a name, whatever the case.',
  },
  'user.role': {
    label: 'Role',
    text: 'Read only can look at the dashboard, servers and checks but change nothing except their own password. Administrator can also change checks and servers, add servers, manage users, and make and revoke tokens.',
  },
  'token.name': {
    label: 'Token name',
    text: 'Who and what will use the token, for example "Sam, ops laptop" or "backup script": 1 to 100 characters, any will do. The list shows it, so you know which one to revoke. The token acts for you: it stops if your account is disabled and goes if it is deleted.',
  },
  'token.scope': {
    label: 'Access',
    text: 'Read only can look at the status, servers and checks but change nothing. Admin can do anything an administrator can, including managing users and tokens, so give it only to a program that makes changes.',
  },
  'server.cluster': {
    label: 'Cluster',
    text: 'A group name such as prod or staging; the Dashboard groups servers by it. Leave empty for none.',
  },
  'maintenance.length': {
    label: 'How long',
    text: 'The most the alerts stay held back, up to a day. Give the restart some room: anything still not back when the time is up alerts then.',
  },
  'maintenance.untilBack': {
    label: 'End early',
    text: 'Ends the window once the server has gone down and is back: its agent reporting again and every check run since and passing. Untick it for work with several restarts, so the window stays open for the whole time.',
  },
  'alert.type': {
    label: 'Type',
    text: 'Where the message goes. Slack and Discord need an incoming webhook URL from that service; Webhook posts JSON to a URL of yours; Email goes through an SMTP server. It cannot be changed later: add a new channel instead.',
  },
  'alert.name': {
    label: 'Name',
    text: 'How the channel is listed here and named by `svcmon alert`, for example ops-slack: 1 to 100 characters, and no two channels share one.',
  },
  'alert.statuses': {
    label: 'Sends on',
    text: 'A check or server changing to one of these sends a message. Down, Warning and Up are the default; untick Up and you hear about problems but not when they end. Unknown is a check with no result or one that could not tell.',
  },
  'alert.url': {
    label: 'URL',
    text: 'Where the hub posts. Slack: an incoming webhook (https://hooks.slack.com/services/…). Discord: a channel webhook (https://discord.com/api/webhooks/…). Webhook: your own receiver, http or https. It is a secret, shown masked after saving.',
  },
  'alert.signingSecret': {
    label: 'Signing secret',
    text: 'If set, the hub signs every message body with HMAC-SHA256 and sends `X-Svcmon-Signature: sha256=…`, so your receiver can check the message came from this hub. Up to 200 characters, shown masked after saving. To stop signing, choose Remove beside the saved secret.',
  },
  'alert.headers': {
    label: 'Headers',
    text: 'Extra HTTP headers on every message, such as `Authorization` for a receiver that wants a token. Up to 10. Values are secrets, shown masked; Host, Content-Type and the other headers the hub sets itself are not allowed.',
  },
  'alert.smtpHost': {
    label: 'SMTP server',
    text: 'The mail server the hub sends through, such as smtp.example.com or a relay on the internal network.',
  },
  'alert.smtpPort': {
    label: 'Port',
    text: 'Empty means 587, the usual port for STARTTLS. SSL/TLS usually uses 465.',
  },
  'alert.security': {
    label: 'Security',
    text: 'STARTTLS (the default) and SSL/TLS encrypt the connection, and the hub will not send if the server cannot. None is for a trusted relay on the internal network only.',
  },
  'alert.username': {
    label: 'SMTP user name',
    text: 'The account the hub signs in to the mail server with. Leave empty for a relay that takes mail without signing in.',
  },
  'alert.password': {
    label: 'SMTP password',
    text: "The mail account's password, if it has one. It is a secret: shown masked, and when you edit the channel an empty field keeps the saved one. Remove takes the saved one away; clear the user name too and the hub stops signing in.",
  },
  'alert.from': {
    label: 'From',
    text: 'The sender address on every message, such as svcmon@example.com. Many mail servers only accept addresses they own.',
  },
  'alert.to': {
    label: 'To',
    text: 'Who gets the messages: 1 to 20 addresses, separated by commas. An email-to-SMS gateway address works too.',
  },
  'alert.format': {
    label: 'Format',
    text: "HTML shows a coloured status band, the details and, when the hub knows its public address, a button to the server's page, with a plain-text part for other mail programs. Plain text only is for pagers and email-to-SMS gateways.",
  },
  'alert.enabled': {
    label: 'Enabled',
    text: 'A disabled channel keeps its settings but is sent nothing. Send test still works, to try it before switching it back on.',
  },
};

/** The explanation of one check type from the Add check help, for the info icon beside the target field. */
export function typeHelp(type) {
  return HELP.addCheck.fields.find((f) => f.name.split(', ').includes(type))?.text ?? '';
}

const helpKey = (topic) => `sm-help-${topic}`;

/** Whether the help panel for a topic was left open. Storage can be missing or throw, so it just means closed. */
export function loadHelpOpen(topic, storage) {
  try {
    return storage?.getItem(helpKey(topic)) === '1';
  } catch {
    return false;
  }
}

export function saveHelpOpen(topic, open, storage) {
  try {
    storage?.setItem(helpKey(topic), open ? '1' : '0');
  } catch {
    // the panel still works; it just will not be remembered
  }
}

/** Splits "a `b` c" into text and code pieces, for rendering without injecting HTML. */
export function parts(text) {
  return text.split('`').map((piece, i) => ({ text: piece, code: i % 2 === 1 })).filter((p) => p.text !== '');
}
