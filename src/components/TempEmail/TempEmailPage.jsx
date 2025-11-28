import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./TempEmailPage.css";

const TempEmailPage = () => {
  const navigate = useNavigate();
  const [tempEmail, setTempEmail] = useState("");
  const [token, setToken] = useState("");
  const [inbox, setInbox] = useState([]);
  const [loadingGenerate, setLoadingGenerate] = useState(false);
  const [loadingInbox, setLoadingInbox] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem("temp_email");
    const savedToken = localStorage.getItem("temp_token");

    if (savedEmail && savedToken) {
      setTempEmail(savedEmail);
      setToken(savedToken);
      fetchInbox(savedToken);
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    const interval = setInterval(() => {
      fetchInbox(token, { silent: true });
    }, 30000);
    return () => clearInterval(interval);
  }, [token]);

  const generateEmail = async () => {
    try {
      setLoadingGenerate(true);
      const res = await axios.post(
        "https://shadow-bcakend-notluci.replit.app/api/create-email"
      );
      const { email, token: authToken } = res.data;

      setTempEmail(email);
      setToken(authToken);
      localStorage.setItem("temp_email", email);
      localStorage.setItem("temp_token", authToken);

      await fetchInbox(authToken, { silent: true });
    } catch (err) {
      alert("Failed to generate email.");
    } finally {
      setLoadingGenerate(false);
    }
  };

  const fetchInbox = async (authToken = token, options = {}) => {
    try {
      setLoadingInbox(true);
      const res = await axios.get(
        "https://shadow-bcakend-notluci.replit.app/api/inbox",
        {
          headers: { Authorization: authToken },
        }
      );
      setInbox(res.data);
    } catch (err) {
      if (!options.silent) alert("Failed to fetch inbox.");
    } finally {
      setLoadingInbox(false);
    }
  };

  const deleteInbox = () => {
    localStorage.removeItem("temp_email");
    localStorage.removeItem("temp_token");
    setTempEmail("");
    setToken("");
    setInbox([]);
  };

  const handleCopy = () => {
    if (!tempEmail) return;
    navigator.clipboard.writeText(tempEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="mask-mail-wrapper">
      <div className="mail-back-row">
        <button className="mail-back-btn" onClick={() => navigate("/")}>
          ← Back to veil
        </button>
      </div>

      <div className="mask-mail-grid">
        <div className="mail-lore">
          <p className="mail-label">Mask Mail Relay</p>
          <h1>Ghost your inbox. Summon disposable mailboxes on demand.</h1>
          <p className="mail-description">
            Each relay you mint routes newsletters, OTPs, and confirmations
            straight through our encrypted mesh. No personal inbox. No metadata
            bleed. Just delete the channel and the trail evaporates.
          </p>

          <div className="mail-lore-grid">
            <div className="lore-card">
              <p className="lore-label">Relay Lifetime</p>
              <p className="lore-value">unlimited</p>
            </div>
            <div className="lore-card">
              <p className="lore-label">Burst Capacity</p>
              <p className="lore-value">50 msgs</p>
            </div>
            <div className="lore-card">
              <p className="lore-label">Auto purge</p>
              <p className="lore-value">On delete</p>
            </div>
          </div>

          {tempEmail && (
            <div className="mail-identity">
              <div>
                <p className="identity-label">Your Email</p>
                <p className="identity-email">{tempEmail}</p>
              </div>
              <button className="copy-chip" onClick={handleCopy}>
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          )}
        </div>

        <div className="mail-console">
          {tempEmail && (
            <div className="mail-identity mobile-identity">
              <div>
                <p className="identity-label">Your Email</p>
                <p className="identity-email">{tempEmail}</p>
              </div>
              <button className="copy-chip" onClick={handleCopy}>
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          )}
          {!tempEmail ? (
            <div className="generate-panel">
              <div className="generate-orb" />
              <h2>Mint a Free Email</h2>
              <p>
                We pair you with a disposable address and relay token. Share it
                anywhere, burn it whenever you like.
              </p>
              <button
                className="primary-generate-btn"
                onClick={generateEmail}
                disabled={loadingGenerate}
              >
                {loadingGenerate ? "Generating..." : "Start mask mail"}
              </button>
            </div>
          ) : (
            <>
              <div className="inbox-panel">
                <div className="inbox-panel-header">
                  <div>
                    <p className="inbox-label">Mask Inbox</p>
                    <h3>
                      {inbox.length ? `${inbox.length} messages` : "Empty"}
                    </h3>
                  </div>
                  <div className="inbox-actions">
                    <button
                      className="ghost-btn"
                      onClick={() => fetchInbox()}
                      disabled={loadingInbox}
                    >
                      {loadingInbox ? "Refreshing..." : "Refresh"}
                    </button>
                    <button className="ghost-btn danger" onClick={deleteInbox}>
                      Delete relay
                    </button>
                  </div>
                </div>

                {loadingInbox ? (
                  <div className="console-empty">Loading messages…</div>
                ) : inbox.length === 0 ? (
                  <div className="console-empty">No emails yet.</div>
                ) : (
                  <div className="mail-list">
                    {inbox.map((mail) => (
                      <button
                        key={mail.id}
                        className="mail-pill"
                        onClick={() => navigate(`/email/${mail.id}`)}
                      >
                        <span className="pill-from">
                          {mail.from.address || "Unknown sender"}
                        </span>
                        <span className="pill-subject">
                          {mail.subject || "(No subject)"}
                        </span>
                        <span className="pill-time">
                          {new Date(mail.createdAt).toLocaleTimeString()}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default TempEmailPage;
