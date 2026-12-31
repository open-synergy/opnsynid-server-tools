# Deactivate Frequency Rule Set

> **Module:** `ssi_frequency`\
> **Model:** `frequency_set`\
> **Menu:** Settings > Technical > Frequency > Frequency Rule Set\
> **Actor:** user in group _Administration / Settings_\
> **Active:** `true` → `false`\
> **Requires:** `01-create`

## Pre-Condition

- **Record:** The record is currently active.
- **Config:** Developer mode is activated, so that the **Technical** menu is shown.
- **Access:** User is in group _Administration / Settings_.

## Flow

1. Open the **Settings > Technical > Frequency > Frequency Rule Set** menu.
2. Select one or more records to deactivate (check the checkbox).
3. Click **Actions** > **Archive**. **(14.0: "Action")**
4. Click **OK** to confirm.

## Post-Condition

- The records are archived and no longer appear in the default list view.
- Deactivated records cannot be selected on new records.
