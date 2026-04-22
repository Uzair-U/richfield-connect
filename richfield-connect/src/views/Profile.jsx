import { Link } from "react-router-dom";
import { useState } from "react";
import { useAppContext } from "../context/useAppContext";

function getInitials(fullName = "") {
  const names = fullName.trim().split(" ").filter(Boolean);
  return names.slice(0, 2).map((name) => name[0].toUpperCase()).join("");
}

function Profile() {
  const { user, posts, updateBio } = useAppContext();
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bioDraft, setBioDraft] = useState("");
  const [bioError, setBioError] = useState("");

  if (!user) {
    return (
      <section className="container page">
        <div className="panel">
          <h2>Profile</h2>
          <p>No registered profile found yet.</p>
          <Link to="/signup" className="btn-primary">
            Go to Sign Up
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container page">
      <div className="panel profile-card">
        <div className="avatar">{getInitials(user.fullName)}</div>
        <h2>{user.fullName}</h2>
        <p className="muted">{user.email}</p>

        <div className="profile-info-grid">
          <p>
            <strong>Student Number:</strong> {user.studentNumber}
          </p>
          <p>
            <strong>Campus:</strong> {user.campus}
          </p>
        </div>

        <div>
          <strong>Interests:</strong>
          <div className="tag-list">
            {user.interests.map((interest) => (
              <span key={interest} className="tag">
                {interest}
              </span>
            ))}
          </div>
        </div>

        {isEditingBio ? (
          <div className="bio-editor">
            <textarea
              rows="4"
              value={bioDraft}
              onChange={(event) => {
                setBioDraft(event.target.value);
                if (bioError) setBioError("");
              }}
            />
            {bioError && <p className="error-text">{bioError}</p>}
            <div className="bio-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  const cleanBio = bioDraft.trim();
                  if (cleanBio.length < 20) {
                    setBioError("Bio must be at least 20 characters.");
                    return;
                  }

                  // Simple save: update global state so localStorage sync runs.
                  updateBio(cleanBio);
                  setIsEditingBio(false);
                }}
              >
                Save Bio
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setBioDraft(user.bio);
                  setBioError("");
                  setIsEditingBio(false);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="profile-bio">{user.bio}</p>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setBioDraft(user.bio);
                setIsEditingBio(true);
              }}
            >
              Edit Bio
            </button>
          </>
        )}

        <div className="stats-row">
          <div>
            <strong>{posts.length}</strong>
            <span>Posts</span>
          </div>
          <div>
            <strong>24</strong>
            <span>Connections</span>
          </div>
          <div>
            <strong>5</strong>
            <span>Groups</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Profile;