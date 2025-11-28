import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./EmailDetailPage.css";

const EmailDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [email, setEmail] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmail = async () => {
      try {
        const token = localStorage.getItem("temp_token");
        const res = await fetch(
          `https://shadow-bcakend-notluci.replit.app/api/message/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = await res.json();
        if (res.ok) setEmail(data);
        else setEmail(null);
      } catch (err) {
        setEmail(null);
      } finally {
        setLoading(false);
      }
    };

    fetchEmail();
  }, [id]);

  if (loading)
    return (
      <section className="mail-detail-wrapper">
        <div className="detail-card">Loading message…</div>
      </section>
    );

  if (!email)
    return (
      <section className="mail-detail-wrapper">
        <div className="detail-card">Message not found.</div>
      </section>
    );

  return (
    <section className="mail-detail-wrapper">
      <div className="mail-detail-top">
        <button className="mail-detail-back" onClick={() => navigate(-1)}>
          ← Back to inbox
        </button>
        <span className="mail-detail-pill">Mask Mail</span>
      </div>

      <div className="detail-card">
        <header className="detail-headline">
          <div>
            <p className="detail-label">Subject</p>
            <h1>{email.subject || "Untitled message"}</h1>
          </div>
          <p className="detail-time">
            {new Date(email.createdAt).toLocaleString()}
          </p>
        </header>

        <div className="detail-grid">
          <div>
            <p className="detail-label">From</p>
            <p className="detail-value">{email.from?.address || "Unknown"}</p>
          </div>
          {email.to && email.to.length > 0 && (
            <div>
              <p className="detail-label">To</p>
              <p className="detail-value">
                {email.to.map((t) => t.address).join(", ")}
              </p>
            </div>
          )}
        </div>

        <div className="detail-body">
          <div
            dangerouslySetInnerHTML={{
              __html: email.html || "<p>(No content)</p>",
            }}
          />
        </div>

        {email.attachments && email.attachments.length > 0 && (
          <div className="detail-attachments">
            <p className="detail-label">Attachments</p>
            <ul>
              {email.attachments.map((att) => (
                <li key={att.id}>
                  <a
                    href={`https://api.mail.tm/messages/${email.id}/attachments/${att.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={att.filename}
                  >
                    {att.filename} ({Math.round(att.size / 1024)} KB)
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default EmailDetailPage;
