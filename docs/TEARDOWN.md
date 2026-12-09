# Teardown

Run this **only after the live presentation**. It deletes every Azure resource for the
Up In The Clouds project and cannot be undone.

## 1. Delete the resource group

Deletes the container app, Function App, Cosmos DB, Service Bus, storage, Container
Registry, AI Language, Key Vault and managed identities in one step.

    RG=rg-cpsy300-project-upthecloud
    az group delete -n $RG --yes
    az group exists -n $RG        # should print: false

## 2. Purge AI Language

Azure keeps a deleted Language resource soft-deleted for 48 hours. Purge it so it is
gone for good and the name can be reused.

    az cognitiveservices account list-deleted -o table
    az cognitiveservices account purge -g $RG -n lang-recipes-upthecloud-7475 -l westus2
    az cognitiveservices account list-deleted -o table   # should be empty

## 3. Purge Key Vault (only if the bonus was done)

Key Vault is soft-deleted for 90 days.

    az keyvault list-deleted -o table
    az keyvault purge -n <vault-name>
    az keyvault list-deleted -o table   # should be empty

## 4. Clean up GitHub

- Delete the OAuth app: GitHub → Settings → Developer settings → OAuth Apps →
  cpsy300-upthecloud-signin → Delete application.
- The repository stays for marking. The deploy workflows will fail after teardown,
  which is expected.

## 5. Confirm

    az resource list -g $RG -o table   # should report the group does not exist

Nothing is left running, so nothing keeps costing money.