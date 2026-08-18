import { useUser } from "../context/StudentContext";

function ProfilePanel() {
  const student = useUser();

  return (
    <section className="profile-panel card">
      <h3>Student Details</h3>
      <hr className="divider" />
      <div className="profile-info">
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>Email:</strong> {student.email}</p>
        <p><strong>Year:</strong> {student.year}</p>
      </div>
    </section>
  );
}

export default ProfilePanel;
