# Delete Frequency

> **Module:** `ssi_frequency`\
> **Model:** `frequency`\
> **Menu:** Settings > Technical > Frequency > Frequencies\
> **Actor:** user in group _Administration / Settings_\
> **Requires:** `01-create`

## Pre-Condition

- **Record:** The record to delete exists.
- **Config:** Developer mode is activated, so that the **Technical** menu is shown.
- **Access:** User is in group _Administration / Settings_.

## Flow

1. Open the **Settings > Technical > Frequency > Frequencies** menu.
2. Select one or more records to delete (check the checkbox).
3. Click **Actions** > **Delete**. **(14.0: "Action")**
4. Click **OK** to confirm.

## Post-Condition

- The selected records are permanently removed from the system.
