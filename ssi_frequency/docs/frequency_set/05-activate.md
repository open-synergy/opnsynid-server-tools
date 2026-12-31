# Activate Frequency Rule Set

> **Module:** `ssi_frequency`\
> **Model:** `frequency_set`\
> **Menu:** Settings > Technical > Frequency > Frequency Rule Set\
> **Actor:** user in group _Administration / Settings_\
> **Active:** `false` → `true`\
> **Requires:** `04-deactivate`

## Pre-Condition

- **Record:** The record is currently archived.
- **Config:** Developer mode is activated, so that the **Technical** menu is shown.
- **Access:** User is in group _Administration / Settings_.

## Flow

1. Open the **Settings > Technical > Frequency > Frequency Rule Set** menu.
2. Enable the **Archived** filter in the search bar.
3. Select one or more records to reactivate (check the checkbox).
4. Click **Actions** > **Unarchive**. **(14.0: "Action")** No dialog appears.

## Post-Condition

- The records are restored and appear again in the default list view.
