# Edit Frequency

> **Module:** `ssi_frequency`\
> **Model:** `frequency`\
> **Menu:** Settings > Technical > Frequency > Frequencies\
> **Actor:** user in group _Administration / Settings_\
> **Requires:** `01-create`\
> **Inline Actions:** `action_generate_code` (Generate Code)

## Pre-Condition

- **Record:** The record to edit exists.
- **Config:** Developer mode is activated, so that the **Technical** menu is shown.
- **Config:** An active `sequence.template` exists for `frequency`; it is only needed
  when the code is assigned with **Generate Code**.
- **Access:** User is in group _Administration / Settings_.

## Flow

1. Open the **Settings > Technical > Frequency > Frequencies** menu.
2. Find and open the record to edit.
3. Click **Edit**, then change the required fields, for example **Name** and **Repeat
   Every**.
4. Optionally change how the rule is narrowed, for example tick **Use Months** and
   select the months.
5. If the code is still **/**, click **Generate Code** in the header to assign the code
   from the `sequence.template`. You may also type a code manually instead. A code left
   as **/** stays unassigned until **Generate Code** is used.
6. Click **Save**.

## Post-Condition

- The record is updated with the new values.
