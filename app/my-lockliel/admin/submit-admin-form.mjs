// Keep the lock until the refreshed view is ready, even for a second submit
// dispatched before React has painted the disabled button.
const pending = new WeakSet();

/**
 * @param {import("react").FormEvent<HTMLFormElement>} event
 * @param {{
 *   setWorking: (working: boolean) => void,
 *   setMessage: (message: string) => void,
 *   send: () => Promise<Response>,
 *   load: () => Promise<boolean>,
 *   success: string,
 *   failure: string,
 *   conflict?: string,
 *   afterReset?: () => void
 * }} options
 */
export async function submitAdminForm(event, options) {
  event.preventDefault();
  // React clears currentTarget as soon as the event handler yields.
  const form = event.currentTarget;
  if (pending.has(form)) return;
  pending.add(form);
  const { setWorking, setMessage, send, load, success, failure, conflict, afterReset } = options;
  setWorking(true);
  setMessage("");
  let saved = false;
  const stale = success + " Refresh the page to see the update. Do not submit it again.";
  const unknown = "Could not confirm the save. Check the record before trying again.";
  try {
    const response = await send();
    const data = await response.json().catch(() => null);
    if (!response.ok) {
      const message = typeof data?.error === "string" && data.error;
      setMessage(response.status === 409 && conflict ? conflict : message || failure);
      return;
    }
    if (data?.ok !== true) {
      setMessage(unknown);
      return;
    }
    saved = true;
    form.reset();
    afterReset?.();
    setMessage(success);
    if (!await load()) setMessage(stale);
  } catch {
    setMessage(saved ? stale : unknown);
  } finally {
    pending.delete(form);
    setWorking(false);
  }
}
