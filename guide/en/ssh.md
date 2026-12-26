## Choose a sign-in method {#auth}

Enter the **address**, **username** and **SSH port** separately. Do not paste `train@host:22` into the address box. A blank name becomes `IP-User-Port`, for example `192.0.2.10-train-22`.

| Method | What to enter | Notes |
|---|---|---|
| Password | SSH password | Use the remote account password |
| Private key file | Local private key | Do not select a `.pub` file. Enter a passphrase if encrypted |
| Pasted private key | Entire key text | Include BEGIN and END lines, plus a passphrase if encrypted |

RSA, Ed25519 and ECDSA keys in OpenSSH or PEM format are supported. Leave the **Key passphrase** blank for unencrypted keys. On the first connection, confirm the host fingerprint with your administrator.

## Profiles and autofill {#profiles}

When prompted, choose whether to save the new connection. Select No for a temporary session. Saved profiles remember credentials only after successful authentication with the vault enabled.

- Type at least **four characters** in the name, address, username, port or key path field to see suggestions. You can also click an offline address on the left.
- Selecting a profile fills in the connection and available credentials. Passwords, private keys and passphrases are masked and excluded from suggestions. File login still needs the original key file.
- Changing the host, user, SSH port or sign-in method clears filled secrets. In **Servers**, click a name in the connection table to rename it or clear it to restore the default. Right-click the row to edit or remove a server. Workspace tabs show the name only.

See [credential vault settings](settings.html#vault) and [adding or clearing profiles](settings.html#archives).

## Connect multiple servers {#multiple}

Open **Servers** in the top bar. Select a host or user to include all ports underneath, or select individual ports. Check the table, click **Connect selected** and complete each sign-in.

![Server tree and connection table with matching selections](shot:saved)

The same host, user and port reuse an active connection. Different users or ports get separate tabs. A DNS name and IP address can be treated as separate hosts.

| Control | Result |
|---|---|
| Switch in My servers | Connect, disconnect or cancel a retry without leaving the page |
| Online server address | Enter its workspace |
| × on a tab | Hide the workspace and keep the connection and tasks |
| Monitor all | Combine data from multiple servers |

## Reconnecting {#retry}

A red dot means at least one server is online. Windows also receives a taskbar badge request. Pending connections alone do not count. By default retries follow delays of 3, 6, 12, 24 and 48 seconds. The client stops retrying after five failures and reports each interruption at most once. Adjust [alert and retry settings](settings.html#notifications) as needed. Manual disconnects, authentication failures and host key mismatches require manual action.

The app resumes sampling and tries to restore TensorBoard tasks. Automatic ports may change. Terminals start new sessions without replaying commands. Restart incomplete transfers manually.
