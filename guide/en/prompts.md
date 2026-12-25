## SSH access {#ssh}

Open **Prompt Template** on a server tab or pick a server under **Monitor all**. Choose **SSH access**. The preview includes the host, account, SSH port and authentication method.

The prompt asks an AI tool on your machine to verify the fingerprint, connect and report the current user, host and working directory. **Copy prompt** only writes to your clipboard. RemoteAnything does not contact an AI service or run the prompt. Use a trusted tool with access to your local terminal.

## Local TensorBoard {#tensorboard}

1. Choose **Local TensorBoard** and select a saved experiment or **Custom experiment**.
2. Enter the Conda environment and remote log directory for a new experiment. Leave the Conda binary blank for discovery. Select automatic or fixed ports independently.
3. Review the preview. A running task includes its actual mapping and instructions to verify and reuse it. Forward-only tasks preserve the existing remote service.
4. Copy the prompt into a local AI tool. It asks the tool to check the HTTP response, return a clickable local link and mapping, and explain how to stop the session.

![TensorBoard prompt with an example server and hidden credentials](shot:prompt)

## Control credential disclosure {#secrets}

Secrets default to `<redacted>`. Prefer a local SSH agent, key path or interactive authentication. If you need the full credentials, verify the recipient before confirming **Include credentials**.

| Sign-in method | Information included after confirmation |
|---|---|
| Password | Login password |
| Pasted key | Private key text and passphrase |
| Key file | Path and passphrase. Confirm **Include private key text** separately to read the file |

The app can use an active connection or an available saved credential when the vault is enabled. Copying, leaving the page or waiting 60 seconds masks the preview again. **This cannot revoke copied or pasted data**. Clipboard history, sync services, AI logs and chats may retain copies. Never post full prompts in issue reports.
