# Deactivate Duration

> **Module:** `base_duration`\
> **Model:** `base.duration`\
> **Menu:** Settings > Technical > Resource > Duration\
> **Actor:** user in group _Administration / Settings_\
> **Active:** `true` → `false`\
> **Requires:** `01-create`

## Pre-Condition

- **Record:** The record is currently active.
- **Access:** User is in group _Administration / Settings_ and developer mode is
  activated, because the **Technical** menu is only shown in developer mode.

## Flow

1. Open the **Settings > Technical > Resource > Duration** menu.
2. Select one or more records to deactivate (check the checkbox).
3. Click **Action** > **Archive**.
4. Click **OK** to confirm.

## Post-Condition

- The records are archived and no longer appear in the default list view.
