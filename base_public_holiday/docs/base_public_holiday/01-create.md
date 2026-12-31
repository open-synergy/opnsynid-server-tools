# Create Public Holidays

> **Module:** `base_public_holiday`\
> **Model:** `base.public.holiday`\
> **Menu:** Settings > Technical > Resource > Public Holidays\
> **Actor:** user in group _Administration / Settings_

## Pre-Condition

- **Data:** The country to be selected exists, if the holidays are specific to a
  country.
- **Data:** No public holiday calendar exists yet for the same year and country.
- **Access:** User is in group _Administration / Settings_ and has developer mode
  activated, so that the **Technical** menu is visible.

## Flow

1. Open the **Settings > Technical > Resource > Public Holidays** menu.
2. Click the **Create** button.
3. Fill in the fields:
   - **Calendar Year** _(required)_: the year of the calendar. The current year is
     filled in by default.
   - **Country**: the country the holidays apply to. Leave it empty for a calendar that
     applies to all countries.
4. On the **Public Holidays** tab, add the holiday dates. Repeat the following steps as
   many times as needed:
   - Click **Add a line**.
   - Fill in the line with:
     - **Date** _(required)_: the holiday date, within the calendar year.
     - **Name** _(required)_: the name of the holiday.
     - **Related States**: the states the holiday is limited to, if any.
     - **Date may change**: tick it when the date is not fixed.
5. Click **Save**.

## Post-Condition

- A new public holiday calendar is created with the entered holiday lines.
