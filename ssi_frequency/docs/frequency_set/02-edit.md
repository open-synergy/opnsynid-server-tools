# Edit Frequency Rule Set

> **Module:** `ssi_frequency`\
> **Model:** `frequency_set`\
> **Menu:** Settings > Technical > Frequency > Frequency Rule Set\
> **Actor:** user in group _Administration / Settings_\
> **Requires:** `01-create`\
> **Inline Actions:** `action_generate_code` (Generate Code)

## Pre-Condition

- **Record:** The record to edit exists.
- **Config:** Developer mode is activated, so that the **Technical** menu is shown.
- **Data:** At least one Frequency is not yet in the rule set.
- **Config:** An active `sequence.template` exists for `frequency_set`; it is only
  needed when the code is assigned with **Generate Code**.
- **Access:** User is in group _Administration / Settings_.

## Flow

1. Open the **Settings > Technical > Frequency > Frequency Rule Set** menu.
2. Find and open the record to edit.
3. Click **Edit**, then change the required fields, for example **Days Ahead to
   Schedule**.
4. On the **Frequency Rules** tab, click **Add a line**, then click the rule to add in
   the selection window. Each line shows:
   - **Code**: the code of the rule.
   - **Name**: the name of the rule.
5. If the code is still **/**, click **Generate Code** in the header to assign the code
   from the `sequence.template`. You may also type a code manually instead. A code left
   as **/** stays unassigned until **Generate Code** is used.
6. Click **Save**.

## Post-Condition

- The record is updated with the new values.
