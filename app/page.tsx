
"use client";

import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";

type EventRow = {
  id: string;
  name: string;
  event_date: string | null;
  visibility: "public" | "private";
  is_published: boolean;
  ai_enabled: boolean;
  allow_download: boolean;
};

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState<string | null>(null);
  const [events, setEvents] = useState<EventRow[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("Sign in with your admin account.");
  const [busy, setBusy] = useState(false);

  const supabase = getSupabase();

  async function refresh() {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user?.email ?? null);

    if (!user) {
      setEvents([]);
      return;
    }

    const { data, error } = await supabase
      .from("events")
      .select("id,name,event_date,visibility,is_published,ai_enabled,allow_download")
      .order("created_at", { ascending: false });

    if (error) setMessage(error.message);
    else setEvents((data ?? []) as EventRow[]);
  }

  useEffect(() => {
    refresh();

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange(() => {
        refresh();
      });

    return () => subscription.unsubscribe();
  }, []);

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    setMessage(error ? error.message : "Signed in.");
    await refresh();
    setBusy(false);
  }

  async function signOut() {
    await supabase.auth.signOut();
    await refresh();
    setMessage("Signed out.");
  }

  async function createEvent(e: React.FormEvent) {
    e.preventDefault();

    if (!name.trim()) return;

    setBusy(true);

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      setMessage("Please sign in first.");
      setBusy(false);
      return;
    }

    const { error } = await supabase.from("events").insert({
      owner_id: user.id,
      name: name.trim()
    });

    setMessage(error ? error.message : "Event created.");
    setName("");
    await refresh();
    setBusy(false);
  }

  async function updateEvent(id: string, patch: Partial<EventRow>) {
    const { error } = await supabase
      .from("events")
      .update(patch)
      .eq("id", id);

    setMessage(error ? error.message : "Event updated.");
    await refresh();
  }

  async function deleteEvent(id: string) {
    if (!confirm("Delete this event?")) return;

    const { error } = await supabase
      .from("events")
      .delete()
      .eq("id", id);

    setMessage(error ? error.message : "Event deleted.");
    await refresh();
  }

  return (
    <main className="shell">
      <header className="top">
        <div className="brand">
          <span className="mark">P</span>
          <span>PhotoKhoj</span>
        </div>
        <span className="tag">EVENT PHOTO PLATFORM</span>
      </header>

      <section className="hero">
        <p className="eyebrow">YOUR EVENTS, ONE PLACE</p>
        <h1>Find every moment.</h1>
        <p className="sub">
          Create event galleries and manage access
          from one simple dashboard.
        </p>
      </section>

      <section className="panel">
        {!user ? (
          <>
            <div className="panelHead">
              <div>
                <p className="eyebrow">ADMIN ACCESS</p>
                <h2>Sign in</h2>
              </div>
              <span className="lock">PRIVATE</span>
            </div>

            <form onSubmit={signIn} className="form">
              <label>
                Email
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </label>

              <label>
                Password
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </label>

              <button disabled={busy}>
                {busy ? "Please wait..." : "Sign in"}
              </button>
            </form>
          </>
        ) : (
          <>
            <div className="panelHead">
              <div>
                <p className="eyebrow">SIGNED IN AS</p>
                <h2>{user}</h2>
              </div>
              <button className="secondary" onClick={signOut}>
                Sign out
              </button>
            </div>

            <form onSubmit={createEvent} className="create">
              <input
                placeholder="New event name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
              <button disabled={busy}>Create event</button>
            </form>

            <div className="eventList">
              {events.map(ev => (
                <article className="event" key={ev.id}>
                  <div className="eventTitle">
                    <div>
                      <h3>{ev.name}</h3>
                      <small>
                        {ev.event_date ?? "Date not set"} · {ev.visibility}
                      </small>
                    </div>

                    <button
                      className="danger"
                      onClick={() => deleteEvent(ev.id)}
                    >
                      Delete
                    </button>
                  </div>

                  <div className="toggles">
                    <label>
                      <input
                        type="checkbox"
                        checked={ev.is_published}
                        onChange={e =>
                          updateEvent(ev.id, {
                            is_published: e.target.checked
                          })
                        }
                      />
                      Published
                    </label>

                    <label>
                      <input
                        type="checkbox"
                        checked={ev.ai_enabled}
                        onChange={e =>
                          updateEvent(ev.id, {
                            ai_enabled: e.target.checked
                          })
                        }
                      />
                      AI search enabled
                    </label>

                    <label>
                      <input
                        type="checkbox"
                        checked={ev.allow_download}
                        onChange={e =>
                          updateEvent(ev.id, {
                            allow_download: e.target.checked
                          })
                        }
                      />
                      Downloads allowed
                    </label>

                    <select
                      value={ev.visibility}
                      onChange={e =>
                        updateEvent(ev.id, {
                          visibility: e.target.value as
                            "private" | "public"
                        })
                      }
                    >
                      <option value="private">Private</option>
                      <option value="public">Public</option>
                    </select>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        <p className="notice">{message}</p>
      </section>

      <footer>
        PhotoKhoj · Event photo management dashboard.
      </footer>
    </main>
  );
}
