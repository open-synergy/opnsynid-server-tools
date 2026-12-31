# Create Frequency

> **Module:** `ssi_frequency`\
> **Model:** `frequency`\
> **Menu:** Settings > Technical > Frequency > Frequencies\
> **Actor:** user in group _Administration / Settings_\
> **Inline Actions:** `action_generate_code` (Generate Code)

## Pre-Condition

- **Config:** Developer mode is activated, so that the **Technical** menu is shown.
- **Config:** An active `sequence.template` exists for `frequency`; it is only needed
  when the code is assigned with **Generate Code**.
- **Access:** User is in group _Administration / Settings_.

## Flow

1. Open the **Settings > Technical > Frequency > Frequencies** menu.
2. Click the **New** button. **(14.0: "Create")**
3. Fill in the required fields:
   - **Name** _(required)_: Enter the name of the rule.
   - **Code** _(required)_: Enter a unique code, or enter **/** to assign it later using
     **Generate Code**.
   - **Repeat Every** _(required)_: Enter the number of intervals between two dates.
   - **Interval Type** _(required)_: Select **Yearly**, **Monthly**, **Weekly**, or
     **Daily**.
4. Optionally narrow the rule. Tick **Use Days of Week** and select the days, tick **Use
   Day of Month** and enter **Day of Month** (1 to 31), tick **Use Position** and enter
   **By Position**, or tick **Use Months** and select the months. Tick **Exclusive
   Rule?** if the rule removes dates from a schedule instead of adding them.
5. Click **Generate Code** in the header to assign the code from the
   `sequence.template`. You may also type a code manually instead. A code left as **/**
   stays unassigned until **Generate Code** is used.
6. Click **Save**.

## Post-Condition

- A new Frequency record is created and active.
