# Import Public Holidays from an ICS File

> **Module:** `base_public_holiday`\
> **Model:** `base.public.holiday`\
> **Menu:** Settings > Technical > Resource > Public Holidays\
> **Actor:** user in group _Administration / Settings_\
> **Requires:** `01-create`

## Pre-Condition

- **Record:** The public holiday calendar is saved.
- **Data:** An iCalendar file with the extension `.ics` containing the holiday events,
  dated within the calendar year.
- **Access:** User is in group _Administration / Settings_ and has developer mode
  activated, so that the **Technical** menu is visible.

## Flow

1. Open the **Settings > Technical > Resource > Public Holidays** menu.
2. Open the public holiday calendar.
3. On the **Public Holidays** tab, click **Import from ics**.
4. In the window that appears, select the `.ics` file in **Selected file**.
5. Click **Import**.

## Post-Condition

- One holiday line per event day is added to the calendar, named after the event
  summary.
