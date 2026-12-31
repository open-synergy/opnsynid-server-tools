# Create Frequency Rule Set

> **Module:** `ssi_frequency`\
> **Model:** `frequency_set`\
> **Menu:** Settings > Technical > Frequency > Frequency Rule Set\
> **Actor:** user in group _Administration / Settings_\
> **Inline Actions:** `action_generate_code` (Generate Code)

## Pre-Condition

- **Config:** Developer mode is activated, so that the **Technical** menu is shown.
- **Data:** At least one Frequency exists.
- **Config:** An active `sequence.template` exists for `frequency_set`; it is only
  needed when the code is assigned with **Generate Code**.
- **Access:** User is in group _Administration / Settings_.

## Flow

1. Open the **Settings > Technical > Frequency > Frequency Rule Set** menu.
2. Click the **New** button. **(14.0: "Create")**
3. Fill in the required fields:
   - **Name** _(required)_: Enter the name of the rule set.
   - **Code** _(required)_: Enter a unique code, or enter **/** to assign it later using
     **Generate Code**.
   - **Days Ahead to Schedule**: Enter how many days from today are scheduled.
   - **Early Buffer**: Enter how many days before a scheduled date are allowed.
   - **Late Buffer**: Enter how many days after a scheduled date are allowed.
4. On the **Frequency Rules** tab, click **Add a line**, then click the rule to add in
   the selection window. Each line shows:
   - **Code**: the code of the rule.
   - **Name**: the name of the rule.
   - **Repeat Every**: the number of intervals between two dates.
   - **Interval Type**: the length of one interval.
   - **Exclusive Rule?**: whether the rule removes dates.
5. Click **Generate Code** in the header to assign the code from the
   `sequence.template`. You may also type a code manually instead. A code left as **/**
   stays unassigned until **Generate Code** is used.
6. Click **Save**.

## Post-Condition

- A new Frequency Rule Set record is created and active.
