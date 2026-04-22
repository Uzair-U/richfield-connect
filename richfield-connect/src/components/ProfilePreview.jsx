function ProfilePreview({ formData }) {
  return (
    <aside className="panel profile-preview">
      <h3>Live Profile Preview</h3>
      <p className="muted">This updates while you type.</p>

      <div className="preview-block">
        <strong>Name:</strong> {formData.fullName || "Your name will appear here"}
      </div>
      <div className="preview-block">
        <strong>Campus:</strong> {formData.campus || "No campus selected yet"}
      </div>
      <div className="preview-block">
        <strong>Bio:</strong> {formData.bio || "Add a short bio to preview it."}
      </div>

      <div className="preview-interests">
        <strong>Interests:</strong>
        <div className="tag-list">
          {formData.interests.length > 0 ? (
            formData.interests.map((interest) => (
              <span key={interest} className="tag">
                {interest}
              </span>
            ))
          ) : (
            <span className="muted">Select interests to preview tags.</span>
          )}
        </div>
      </div>
    </aside>
  );
}

export default ProfilePreview;
